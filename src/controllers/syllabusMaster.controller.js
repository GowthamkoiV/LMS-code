const moment = require('moment');
const model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service');
const { syllabusMaster, videoSubTopics } = require('../validation/departmentMaster.validation');
const { validateAsync, validate } = require('@hapi/joi/lib/base');
const { getRemoteAddres } = require('../services/utilsServices')
const { uploadFile } = require('../services/fileUpload')
const fs = require('fs')
const path = require('path');
const envConfig = require('../../config');
const SEND_GRID_API = process.env.SEND_GRID_API
const zeros = require('../services/noOfZero')
const PDFDocument = require('pdfkit');
const base64Img = require('base64-img');
const sgMail = require('@sendgrid/mail');
const imageSize = require('image-size');
const pdfConverter = require("html-pdf");
const { decryptFileContent } = require('../middlewares/uploadFile');
const FIND_SYLLABUS_CODE = require("../services/findSyllabusCode")
const pdfMake = require('pdfmake');
const pdfmake = require('pdfmake');
const { createPdfKitDocument } = require('pdfmake');
const XLSX = require("xlsx");
const ExcelJS = require('exceljs');



function createDynamicDirectory(directoryPath) {
    // Normalize the path to handle different separators and formats
    const normalizedPath = path.normalize(directoryPath);

    // Check if the directory already exists
    if (fs.existsSync(normalizedPath)) {
        // console.log(`Directory "${normalizedPath}" already exists.`);
        return;
    }

    // Create the directory recursively
    fs.mkdirSync(normalizedPath, { recursive: true });
    // console.log(`Directory "${normalizedPath}" created successfully.`);
}


exports.createSyllabus = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        let terminalId = "10.10.63.158";
        // await getRemoteAddres(req).then(function (res) {
        //     terminalId = res
        // });

        const validate = await syllabusMaster.validateAsync(req.body)

        console.log("validate")
        console.log(validate)
        console.log(!validate.id)

        // arun
        if (!validate.id) {

            let findLatestId = await model.lms_syllabus_master.findOne({
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId }
                    ]
                },
                order: [
                    ["id", "DESC"]
                ],
                attributes: ["id"],
                transaction
            })

            let latestId = findLatestId?.id ? findLatestId?.id + 1 : 1

            const noOfZero = zeros(latestId, 4);

            validate.syllabusId = `SS${noOfZero}${latestId}`;


            let generateId = await model.lms_syllabus_master.count({
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId },
                        { departmentCode: validate.departmentCode },
                        { academicYear: validate.academicYear },
                        { graduationType: validate.graduationType },
                        { courseCode: validate.courseCode },
                        { streamCode: validate.streamCode },
                        { year: validate.year },
                        { semester: validate.semester },
                        { section: validate.section },
                        { subjectCode: validate.subjectCode },
                        // { chapter: validate.chapter }
                    ]
                },
                // order: [
                //     ["id", "DESC"]
                // ],
                // attributes: ["id"],
                transaction
            })
            const middleIndex = Math.floor(validate.chapter.length / 2);
            const middleTwoLetters = validate.chapter.slice(middleIndex - 1, middleIndex + 1);

            let folderId = generateId ? generateId : 1

            validate.folderId = middleTwoLetters + generateId
            validate.folderId = `${validate.subjectCode}${middleTwoLetters}${noOfZero}${folderId}`


            //const iv = Buffer.alloc(16, 0)

            let create = await model.lms_syllabus_master.create({
                ...validate, terminalId

            }, { transaction })

            if (validate.documentDetails) {
                let findLatestId = await model.lms_document_upload.findOne({
                    where: {
                        [Op.and]: [
                            { organizationId: validate.organizationId },
                            { groupId: validate.groupId },
                            { institutionId: validate.institutionId },
                            { documentId: validate.syllabusId }
                        ]
                    },
                    order: [
                        ["id", "DESC"]
                    ],
                    attributes: ["id"],
                    transaction
                })

                for (let i = 0; i < validate.documentDetails.length; i++) {
                    let latestId = findLatestId?.id ? findLatestId?.id + 1 : 1

                    const noOfZero = zeros(latestId, 4);

                    validate.topicCode = `TT${noOfZero}${latestId}`;
                    let create = await model.lms_document_upload.create({
                        ...validate,
                        ...validate.documentDetails[i],
                        documentId: validate.syllabusId,
                        terminalId
                    }, { transaction })
                }
            }

            if (validate.mcqData) {

                for (let j = 0; j < validate.mcqData.length; j++) {

                    let create = await model.lms_syllabus_mcq_details.create({
                        ...validate,
                        ...validate.mcqData[j],
                        syllabusId: validate.syllabusId,
                        terminalId
                    }, { transaction })
                }
            }


            let applicationCodeValue = await model.lms_application_codes.findOne({
                where: {
                    applicationCode: validate.subjectCode
                },
                raw: true,
                attributes: ["applicationCodeDesc"],
                transaction
            })

            let subjectValue = applicationCodeValue?.applicationCodeDesc

            create.dataValues.subjectValue = subjectValue


            let directoryPath = path.join(`${envConfig.FILE_STORAGE}`, `${validate.folderId}`)

            createDynamicDirectory(directoryPath)

            await transaction.commit()
            return res.status(200).json({
                error: false,
                result: create,
                message: "Syllabus created successfully!"
            })
        } else {
            let create = await model.lms_syllabus_master.update({
                departmentCode: validate.departmentCode,
                courseCode: validate.courseCode,
                semester: validate.semester,
                section: validate.section,
                subjectCode: validate.subjectCode,
                terminalId
            }, {
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId },
                        { id: validate.id }
                    ]
                }, transaction
            })

            for (let i = 0; i < validate.documentDetails.length; i++) {

                if (validate.documentDetails[i].id) {

                    let create = await model.lms_document_upload.update({
                        ...validate.documentDetails[i],
                        terminalId
                    }, {
                        where: {
                            [Op.and]: [
                                { organizationId: validate.organizationId },
                                { groupId: validate.groupId },
                                { institutionId: validate.institutionId },
                                { id: validate.documentDetails[i].id },
                                { documentId: validate.syllabusId }
                            ]
                        },
                        transaction
                    })
                } else {

                    let create = await model.lms_document_upload.create({
                        //...validate, 
                        organizationId: validate.organizationId,
                        institutionId: validate.institutionId,
                        groupId: validate.groupId,
                        userId: validate.userId,
                        formCode: validate.formCode,
                        ...validate.documentDetails[i],
                        documentId: validate.syllabusId,
                        terminalId
                    }, { transaction })
                }
            }
            for (let j = 0; j < validate.mcqData.length; i++) {

                if (validate.mcqData[j].id) {

                    let create = await model.lms_syllabus_mcq_details.update({
                        ...validate.mcqData[j],
                        terminalId
                    }, {
                        where: {
                            [Op.and]: [
                                { organizationId: validate.organizationId },
                                { groupId: validate.groupId },
                                { institutionId: validate.institutionId },
                                { id: validate.mcqData[j].id },
                                { syllabusId: validate.syllabusId }
                            ]
                        },
                        transaction
                    })
                } else {

                    let create = await model.lms_syllabus_mcq_details.create({
                        //...validate, 
                        organizationId: validate.organizationId,
                        institutionId: validate.institutionId,
                        groupId: validate.groupId,
                        userId: validate.userId,
                        formCode: validate.formCode,
                        ...validate.mcqData[j],
                        syllabusId: validate.syllabusId,
                        terminalId
                    }, { transaction })
                }
            }


            await transaction.commit()
            return res.status(200).json({
                error: false,
                message: "Syllabus updated successfully!"
            })
        }

    } catch (error) {

        await transaction.rollback()
        next(error)
    }
}

exports.uploadDocumentDetails = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        let terminalId = "10.10.63.158";
        // await getRemoteAddres(req).then(function (res) {
        //     terminalId = res
        // });

        const validate = await syllabusMaster.validateAsync(req.body);
        if (validate.id) {
            let create = await model.lms_syllabus_master.update({
                courseCode: validate.courseCode,
                subjectCode: validate.subjectCode,
                chapter: validate.chapter,
                year: validate.year,
                chapterThumbnail: validate.chapterThumbnail,
                encryptionKey: validate.encryptionKey,
                terminalId
            }, {
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId },
                        { id: validate.id }
                    ]
                }, transaction
            })
        }

        for (let i = 0; i < validate.documentDetails.length; i++) {
            let findLatestId = await model.lms_document_upload.findOne({
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId },
                        { documentId: validate.syllabusId }
                    ]
                },
                order: [
                    ["id", "DESC"]
                ],
                attributes: ["topicCode"],
                // transaction
            })

            let topicID;
            if (findLatestId) {
                topicID = Number((findLatestId.topicCode).replace(/\D/g, '')) + 1
            } else {
                topicID = 1;
            }
            const noOfZero = zeros(topicID, 4);

            validate.topicCode = `TT${noOfZero}${topicID}`;

            let findLatestTopicCode = await model.lms_document_upload.findOne({
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId },
                        { documentId: validate.syllabusId },
                        { topicCode: validate.topicCode }
                    ]
                },
                transaction,
                order: [
                    ["topicId", "DESC"]
                ],
                attributes: ["topicId"],
                // transaction
            })
            let topicIdNew
            if (findLatestTopicCode) {
                topicIdNew = findLatestTopicCode.topicId ? findLatestTopicCode.topicId + 1 : 1
            } else {
                topicIdNew = 1
            }

            validate.topicId = topicIdNew;

            if (validate.documentDetails[i].id) {

                let create = await model.lms_document_upload.update({
                    ...validate.documentDetails[i],
                    terminalId
                }, {
                    where: {
                        [Op.and]: [
                            { organizationId: validate.organizationId },
                            { groupId: validate.groupId },
                            { institutionId: validate.institutionId },
                            { id: validate.documentDetails[i].id },
                            { documentId: validate.syllabusId }
                        ]
                    },
                    transaction
                })
            } else {

                let create = await model.lms_document_upload.create({
                    //...validate, 
                    organizationId: validate.organizationId,
                    institutionId: validate.institutionId,
                    groupId: validate.groupId,
                    userId: validate.userId,
                    formCode: validate.formCode,
                    ...validate.documentDetails[i],
                    documentId: validate.syllabusId,
                    topicCode: validate.topicCode,
                    topicId: validate.topicId,
                    terminalId
                }, { transaction })
            }
        }

        for (let j = 0; j < validate.mcqData.length; j++) {
            // console.log(validate.topicCode, "validate.topicCodenew")
            if (validate.mcqData[j].id) {

                let create = await model.lms_syllabus_mcq_details.update({
                    ...validate.mcqData[j],
                    ...validate.topicCode,
                    terminalId
                }, {
                    where: {
                        [Op.and]: [
                            { organizationId: validate.organizationId },
                            { groupId: validate.groupId },
                            { institutionId: validate.institutionId },
                            { id: validate.documentDetails[j].id },
                            { documentId: validate.syllabusId }
                        ]
                    },
                    transaction
                })
            } else {

                let find = await model.lms_syllabus_mcq_details.findOne({
                    where: {
                        syllabusId: validate.syllabusId
                    },
                    attributes: ["questionId"],
                    order: [
                        ["questionId", "DESC"]

                    ],
                    raw: true,
                    transaction
                })


                let questionId = find ? find.questionId + 1 : 1

                let create = await model.lms_syllabus_mcq_details.create({
                    //...validate, 
                    organizationId: validate.organizationId,
                    institutionId: validate.institutionId,
                    groupId: validate.groupId,
                    userId: validate.userId,
                    formCode: validate.formCode,
                    questionId,
                    ...validate.mcqData[j],
                    syllabusId: validate.syllabusId,
                    terminalId,
                    topicCode: validate.topicCode,
                }, { transaction })
            }
        }


        await transaction.commit()
        return res.status(200).json({
            error: false,
            message: "Syllabus updated Successfully!"
        })

    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}

exports.syllabusList = async (req, res, next) => {
    try {

        let { organizationId, institutionId, groupId, departmentName, academicYear, streamVal, sectionVal, graduationTypeVal, yearVal, courseVal,
            semesterVal, subjectValue, chapter, columns } = req.body

        let searchObject = {};
        columns?.forEach((columnItem) => {
            if (columnItem?.searchable && columnItem?.search?.value) {
                Object.assign(searchObject, { [columnItem?.data]: columnItem?.search?.value });
            }
        })



        graduationTypeVal = searchObject?.graduationTypeVal ? searchObject?.graduationTypeVal : graduationTypeVal;
        yearVal = searchObject?.yearVal ? searchObject?.yearVal : yearVal;
        courseVal = searchObject?.courseVal ? searchObject?.courseVal : courseVal;
        semesterVal = searchObject?.semesterVal ? searchObject?.semesterVal : semesterVal;
        sectionVal = searchObject?.sectionVal ? searchObject?.sectionVal : sectionVal;
        subjectValue = searchObject?.subjectValue ? searchObject?.subjectValue : subjectValue;
        departmentName = searchObject?.departmentName ? searchObject?.departmentName : departmentName;
        chapter = searchObject?.chapter ? searchObject?.chapter : chapter;





        let graduationType = graduationTypeVal ? sequelize.where(sequelize.col('graduationTypevalue.applicationCodeDesc'), 'LIKE', `%${graduationTypeVal}%`) : undefined;
        let year = yearVal ? sequelize.where(sequelize.col('yearvalue.applicationCodeDesc'), 'LIKE', `%${yearVal}%`) : undefined;
        let semester = semesterVal ? sequelize.where(sequelize.col('semestervalue.applicationCodeDesc'), 'LIKE', `%${semesterVal}%`) : undefined;
        let section = sectionVal ? sequelize.where(sequelize.col('sectionvalue.applicationCodeDesc'), 'LIKE', `%${sectionVal}%`) : undefined;
        let subjectCode = subjectValue ? sequelize.where(sequelize.col('subjectCodevalue.applicationCodeDesc'), 'LIKE', `%${subjectValue}%`) : undefined;
        chapter = chapter ? sequelize.where(sequelize.col('lms_syllabus_master.chapter'), 'LIKE', `%${chapter}%`) : undefined;
        let departmentCode = departmentName ? sequelize.where(sequelize.col('departmentvalue.departmentName'), 'LIKE', `%${departmentName}%`) : undefined;
        let courseCode = courseVal ? sequelize.where(sequelize.col('courseCodevalue.applicationCodeDesc'), 'LIKE', `%${courseVal}%`) : undefined;

        let list = await model.lms_syllabus_master.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId },
                    departmentCode,
                    graduationType,
                    year,
                    semester,
                    courseCode,
                    section,
                    chapter,
                    subjectCode,
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "graduationTypevalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "courseCodevalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "streamCodeVal",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "courseCodevalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "yearvalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "semestervalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "sectionvalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "subjectCodevalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_department_master,
                    as: "departmentvalue",
                    required: true,
                    attributes: []
                },
            ],
            attributes: {
                include: [
                    [sequelize.col("graduationTypevalue.applicationCodeDesc"), "graduationTypeVal"],
                    [sequelize.col("courseCodevalue.applicationCodeDesc"), "courseVal"],
                    [sequelize.col("streamCodeVal.applicationCodeDesc"), "streamVal"],
                    [sequelize.col("yearvalue.applicationCodeDesc"), "yearVal"],
                    [sequelize.col("semestervalue.applicationCodeDesc"), "semesterVal"],
                    [sequelize.col("sectionvalue.applicationCodeDesc"), "sectionVal"],
                    [sequelize.col("subjectCodevalue.applicationCodeDesc"), "subjectValue"],
                    [sequelize.col("departmentvalue.departmentName"), "departmentName"],

                ],
                exclude: ['chapterThumbnail', 'updatedAt', 'createdAt']
            },
            order: [
                ["id", "DESC"]
            ]
        })


        return res.status(200).json({
            error: false,
            result: list
        })

    } catch (error) {
        next(error)
    }
}

exports.uploadDocumentDetails_new = async (req, res, next) => {
    console.log("uploadDocumentDetails_new started")
    console.log(req.body)
    const transaction = await sequelizeTransaction()
    try {

        let terminalId = "10.10.63.158";
        // await getRemoteAddres(req).then(function (res) {
        //     terminalId = res
        // });

        const validate = await syllabusMaster.validateAsync(req.body);
        //console.log(validate.documentDetails[0].filePath);
        if (validate.id) {
            let create = await model.lms_syllabus_master.update({
                courseCode: validate.courseCode,
                subjectCode: validate.subjectCode,
                chapter: validate.chapter,
                year: validate.year,
                chapterThumbnail: validate.chapterThumbnail,
                encryptionKey: validate.encryptionKey,
                terminalId
            }, {
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId },
                        { id: validate.id }
                    ]
                }, transaction, logging: console.log
            })
        }
        console.log("uploadDocumentDetails_new started 1")
        for (let i = 0; i < validate.documentDetails.length; i++) {
            let findLatestId = await model.lms_document_upload.findOne({
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId },
                        { documentId: validate.syllabusId }
                    ]
                },
                order: [
                    ["id", "DESC"]
                ],
                attributes: ["topicCode"],
                // transaction
            })
            console.log(findLatestId)
            let topicID;
            if (findLatestId) {
                topicID = Number((findLatestId.topicCode).replace(/\D/g, '')) + 1
            } else {
                topicID = 1;
            }
            const noOfZero = zeros(topicID, 4);

            validate.topicCode = `TT${noOfZero}${topicID}`;

            let findLatestTopicCode = await model.lms_document_upload.findOne({
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId },
                        { documentId: validate.syllabusId },
                        { topicCode: validate.topicCode }
                    ]
                },
                transaction,
                order: [
                    ["topicId", "DESC"]
                ],
                attributes: ["topicId"],
                // transaction
            })
            let topicIdNew
            if (findLatestTopicCode) {
                topicIdNew = findLatestTopicCode.topicId ? findLatestTopicCode.topicId + 1 : 1
            } else {
                topicIdNew = 1
            }

            validate.topicId = topicIdNew;

            if (validate.documentDetails[i].id) {

                let create = await model.lms_document_upload.update({
                    ...validate.documentDetails[i],
                    terminalId
                }, {
                    where: {
                        [Op.and]: [
                            { organizationId: validate.organizationId },
                            { groupId: validate.groupId },
                            { institutionId: validate.institutionId },
                            { id: validate.documentDetails[i].id },
                            { documentId: validate.syllabusId }
                        ]
                    },
                    transaction
                })
            } else {
                console.log("validate.id");
                console.log(validate.foldercodevalue);
                try {  //arun
                    //const keyfileBuffer = fs.readFileSync('key.bin');
                    const { name } = path.parse(validate.documentDetails[i].documentName);
                    const Doc_name = path.join(`${name}`);
                    let indexfileBuffer = "";
                    let keyHex = "";
                    let keyfilename = "";
                    let keyfileBuffer = "";
                    let indexfilename = "";

                    console.log(Doc_name);
                    // CNTT0001 - video  CNTT0007 - disection video   CNTT0006 - MCQ
                    if (validate.documentDetails[i].contentType == 'CNTT0001' || validate.documentDetails[i].contentType == 'CNTT0007') {
                        // keyfilename = "d:\\lms-content\\" + validate.foldercodevalue + "\\" + Doc_name + ".bin";
                        // indexfilename = "d:\\lms-content\\" + validate.foldercodevalue + "\\" + Doc_name + ".index.json";
                        createDynamicDirectory("temp");
                        keyfilename = "d:\\lms-content\\temp\\" + Doc_name + ".bin";
                        indexfilename = "d:\\lms-content\\temp\\" + Doc_name + ".index.json";

                        keyfileBuffer = fs.readFileSync(keyfilename);
                        keyHex = keyfileBuffer.toString('hex');
                        indexfileBuffer = fs.readFileSync(indexfilename, 'utf-8');
                        const indexData = JSON.parse(indexfileBuffer);
                        console.log("keyHex  " + keyHex)
                    }
                    let create = await model.lms_document_upload.create({
                        //...validate, 
                        organizationId: validate.organizationId,
                        institutionId: validate.institutionId,
                        groupId: validate.groupId,
                        userId: validate.userId,
                        formCode: validate.formCode,
                        ...validate.documentDetails[i],
                        documentId: validate.syllabusId,
                        topicCode: validate.topicCode,
                        topicId: validate.topicId,
                        encrypt_bin_file: keyHex,
                        encrypt_index_file: indexfileBuffer,
                        foldercodevalue: validate.foldercodevalue,
                        terminalId
                    }, { transaction })
                    if (validate.documentDetails[i].contentType == 'CNTT0001' || validate.documentDetails[i].contentType == 'CNTT0007') {
                        fs.unlink(keyfilename, (err => {
                            indexfilename
                        }))
                        fs.unlink(indexfilename, (err => {
                        }))
                    }

                } catch (error) {
                    console.log(error);
                }
            }
        }
        console.log(validate.mcqData, "validate.mcqData")
        for (let j = 0; j < validate.mcqData.length; j++) {
            console.log(validate.topicCode, "validate.topicCodenew")
            if (validate.mcqData[j].id) {

                let create = await model.lms_syllabus_mcq_details.update({
                    ...validate.mcqData[j],
                    ...validate.topicCode,
                    terminalId
                }, {
                    where: {
                        [Op.and]: [
                            { organizationId: validate.organizationId },
                            { groupId: validate.groupId },
                            { institutionId: validate.institutionId },
                            { id: validate.documentDetails[j].id },
                            { documentId: validate.syllabusId }
                        ]
                    },
                    transaction
                })
            } else {

                let find = await model.lms_syllabus_mcq_details.findOne({
                    where: {
                        syllabusId: validate.syllabusId
                    },
                    attributes: ["questionId"],
                    order: [
                        ["questionId", "DESC"]

                    ],
                    raw: true,
                    transaction
                })


                let questionId = find ? find.questionId + 1 : 1

                let create = await model.lms_syllabus_mcq_details.create({
                    //...validate, 
                    organizationId: validate.organizationId,
                    institutionId: validate.institutionId,
                    groupId: validate.groupId,
                    userId: validate.userId,
                    formCode: validate.formCode,
                    questionId,
                    ...validate.mcqData[j],
                    syllabusId: validate.syllabusId,
                    terminalId,
                    topicCode: validate.topicCode,
                }, { transaction })
            }
        }


        await transaction.commit()
        return res.status(200).json({
            error: false,
            message: "Syllabus updated Successfully!"
        })

    } catch (error) {
        console.log(error)
        await transaction.rollback()
        next(error)
    }
}

exports.syllabusListbyId = async (req, res, next) => {
    const transaction = await sequelizeTransaction();
    try {
        const { organizationId, institutionId, groupId, id } = req.body;


        let list = await model.lms_syllabus_master.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId },
                    { syllabusId: id }
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "subjectCodevalue",
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("subjectCodevalue.applicationCodeDesc"), "subjectName"],
                ]
            },
            raw: true
        });



        let details = await model.lms_document_upload.findAll({

            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { documentId: list.syllabusId }
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "contentdetails",
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("contentdetails.applicationCodeDesc"), "contentTypeName"],
                ]
            },
            raw: true,
            order: [
                ["id", "DESC"]
            ]
        });

        for (const element of details) {
            if (element.contentType == "CNTT0006") {



                let mcqdetails = await model.lms_syllabus_mcq_details.findAll({


                    where: {
                        [Op.and]: [
                            { organizationId },
                            { groupId },
                            { institutionId },
                            { syllabusId: list.syllabusId },
                            { topicCode: element.topicCode },
                            { isActive: 1 }
                        ]
                    }

                });



                element.mcqdata = mcqdetails;
            } else if (element.contentType == "CNTT0008") {


                let questionDetails = await model.lms_syllabus_mcq_details.findAll({
                    where: {
                        [Op.and]: [
                            { organizationId },
                            { groupId },
                            { institutionId },
                            { syllabusId: list.syllabusId },
                            { topicCode: element.topicCode },
                            { contentType: element.contentType }
                        ]
                    }
                });
                element.questionDetails = questionDetails;



            }
        }


        list.details = details;



        await transaction.commit();
        return res.status(200).json({
            error: false,
            result: list
        });

    } catch (error) {
        // console.log(error);
        await transaction.rollback();
        next(error);
    }
}

// Set up storage for multer



exports.uploadFile = async (req, res, next) => {
    try {


        const uploadedFile = req.file;
        // console.log('File uploaded:', uploadedFile);
        // Respond with a success message
        return res.status(200).json({ message: 'File uploaded successfully' });


    } catch (error) {
        next(error)
    }
}


exports.readFile = async (req, res, next) => {
    try {


        const { fileObj } = req.body

        let folderCode = await FIND_SYLLABUS_CODE({ fileObj })

        const folderPath = path.join(`${envConfig.FILE_STORAGE}`, `${folderCode}`);
        const files = fs.readdirSync(folderPath);

        // Get full file paths
        const filePaths = files.map(file => path.join(folderPath, file));
        filePaths.forEach(filePath => {
            console.log(" syllabusMaster.controller  readFile " + filePath);
        });

        return res.status(200).json({
            result: filePaths
        })

    } catch (error) {
        next(error)
    }
}

exports.videoStream = async (req, res, next) => {
    try {

        // const videoPath = 'path/to/your/video.mp4';
        const videoPath = envConfig.FILE_STORAGE

        if (!path.existsSync(videoPath)) {

            fs.mkdirSync(normalizedPath, { recursive: true });
        }
        const stat = fs.statSync(videoPath);
        const fileSize = stat.size;
        const range = req.headers.range;

        if (range) {
            const parts = range.replace(/bytes=/, '').split('-');
            const start = parseInt(parts[0], 10);
            const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
            const chunkSize = end - start + 1;

            const file = fs.createReadStream(videoPath, { start, end });
            const headers = {
                'Content-Range': `bytes ${start}-${end}/${fileSize}`,
                'Accept-Ranges': 'bytes',
                'Content-Length': chunkSize,
                'Content-Type': 'video/mp4',
            };

            res.writeHead(206, headers);
            file.pipe(res);
        } else {
            const headers = {
                'Content-Length': fileSize,
                'Content-Type': 'video/mp4',
            };
            res.writeHead(200, headers);
            fs.createReadStream(videoPath).pipe(res);
        }


    } catch (error) {
        next(error)
    }
}


//send pdf mail to students

const createPDF = (File, pdf_FileName) => {
    try {
        const pdfDoc = new PDFDocument();

        // Create a write stream to save the PDF file
        const pdfStream = fs.createWriteStream(pdf_FileName);

        pdfDoc.pipe(pdfStream);

        // Iterate through the array and add each image to the PDF
        File.forEach((item, index) => {
            pdfDoc.addPage();

            try {
                // Convert base64 to an image file and get its path



                if (typeof base64String !== 'string') {
                    throw new Error(`Invalid base64 format at index ${index}`);
                }
                const imagePath = base64Img.imgSync(base64String, './', `Image_${index}`);


                // Log information about the image
                // console.log(`Added image: Image_${index}`);

                // Add the image to the PDF
                pdfDoc.image(imagePath, { width: 400 });

                // Remove the temporary image file
                fs.unlinkSync(imagePath);
            } catch (imageError) {
                console.error(`Error processing image at index ${index}: ${imageError.message}`);
                // Handle the error or skip the problematic image
            }
        });

        // Finalize the PDF and close the write stream
        pdfDoc.end();

        pdfStream.on('finish', () => {
            // console.log(`PDF saved to ${pdf_FileName}`);
        });

        pdfStream.on('error', (err) => {
            // console.error(`Error creating PDF: ${err}`);
        });
    } catch (error) {
        // console.error(`An error occurred: ${error.message}`);
    }
};


exports.sendMail = async (req, res, next) => {
    try {
        console.log(moment().format('DD-MMM-YYYY'));

        let { File, studentEmail, sendermail, sendername, SubjectDetails, year } = req.body

        console.log("studentEmail", studentEmail)

        console.log("Professor : " + sendername + " Chapter : " + SubjectDetails.chapter
            + " Date : " + moment().format('DD-MMM-YYYY'))
        let MailSubject = "Professor : " + sendername + " Chapter : " + SubjectDetails.chapter
            + " Date : " + moment().format('DD-MMM-YYYY');

        let studnets_list = await model.lms_emp_master.findAll({
            where: {
                [Op.and]: [
                    { year: year },
                    { isActive: 1 },
                    { isDeleted: 0 }
                ]
            }
        })

        studnets_list = JSON.parse(JSON.stringify(studnets_list))

        if (!studnets_list.length) {
            throw new Error(`No data found - '${studnets_list}'`)
        }

        const maillist = []
        //console.log("studentEmail 1 ", studnets_list)
        for (const sd of studnets_list) {
            maillist.push(
                sd.emailId
            )
        }

        console.log("studentEmail 2", maillist)

        // return res.status(500).json({ error: true, message: 'Error sending email' });
        sgMail.setApiKey(SEND_GRID_API);

        let pdfImages = ''

        let image = []


        for (let i = 0; i < File.length; i++) {

            const base64Image = File[i].image;
            const decodedImage = Buffer.from(base64Image, 'base64').toString('binary');
            pdfImages += `<img src="data:image/png;base64,${decodedImage}" alt="Base64 Image" />`;

            // pdfImages += `<img src="${File[i].image}" alt="Base64 Image" />`;
            image.push(pdfImages)

        }

        let templet = `<html>
        <head></head>
        <body style="width:8%%,height:10%">
        ${pdfImages}
        </body>
      </html>`;
        const pdf_FileName = SubjectDetails.chapter + `.pdf`



        const option = {
            "type": "PDF",
            "renderDelay": 2000
        }
        let mailData

        let fonts = {
            Roboto: {
                normal: 'src/utils/fonts/Roboto-Regular.ttf',
                bold: 'src/utils/fonts/Roboto-Medium.ttf',
                italics: 'src/utils/fonts/Roboto-Italic.ttf',
                bolditalics: 'src/utils/fonts/Roboto-MediumItalic.ttf'
            }
        };


        const printer = new pdfMake(fonts);



        const docDefinition = {
            content: File.map((fileItem, index) => ({
                stack: [{
                    text: "Professor : " + sendername + "\nChapter : " + SubjectDetails.chapter
                        + "\nDate : " + moment().format('DD-MMM-YYYY'),
                    fontSize: 14,
                    bold: true,
                    alignment: 'center',
                    margin: [0, 5]
                }, {
                    image: fileItem.image,
                    width: 400, // Adjust width as needed
                    alignment: 'center', // Align image to center
                    margin: [0, 10], // Add margin around the image
                }],
                pageBreak: index < File.length - 1 ? 'after' : undefined
            }))
        };

        let pdfDoc = printer.createPdfKitDocument(docDefinition);

        const chunks = [];
        await new Promise((resolve, reject) => {
            pdfDoc.on('data', chunk => chunks.push(chunk));
            pdfDoc.on('end', () => resolve(Buffer.concat(chunks)));
            pdfDoc.on('error', error => reject(error));
            pdfDoc.end();
        });
        const pdfBytes = Buffer.concat(chunks);
        const base64String = pdfBytes.toString('base64');
        studentEmail = ['arunk.dba@gmail.com']
        //studentEmail = ['arunk.dba@gmail.com', 'madhu.s@dalvkot.com', 'Shrikanthhr5@gmail.com']
        // Send email with the PDF attachment
        try {
            const mailData = await sgMail.sendMultiple({
                //to: 'arunk.dba@gmail.com',
                to: studentEmail,
                from: sendermail,
                subject: MailSubject,
                html: 'Dear Student , <br > <br > <strong> Herewith attached the notes for the date ' + moment().format('DD-MMM-YYYY') + '  </strong> <br> <br> Regards, <br> <br>' + sendername, // Add your HTML content here if needed
                attachments: [
                    {
                        filename: pdf_FileName,
                        content: base64String,
                        type: 'application/pdf',
                        disposition: 'attachment'
                    }
                ]
            });

            // Return success response
            return res.status(200).json({ error: false, resultMetaData: mailData, result: 'Mail sent successfully' });
        } catch (error) {
            console.error('Error sending email:', error);
            return res.status(500).json({ error: true, message: 'Error sending email' });
        }


    } catch (error) {
        next(error)
    }
}


exports.decryptFile = async (req, res, next) => {
    try {

        let { filePath } = req.body

        let fileDirectory = path.join('D:', 'lms-backend', 'video', `${filePath}`)

        // console.log(fileDirectory)

        const output = await decryptFileContent(fileDirectory)

        return res.status(200).json({
            error: false,
            message: "file decrypted",
            result: output
        })

    } catch (error) {
        next(error)
    }
}


exports.chaptersListNew = async (req, res, next) => {
    try {
        console.log("chaptersListNew");
        let { organizationId, groupId, institutionId, departmentCode, courseCode, year, semester, section, subjectCode, chapter, academicYear, graduationType, streamCode } = req.body
        chapter = chapter ? { chapter } : undefined
        courseCode = courseCode ? { courseCode } : undefined
        year = year ? { year } : undefined;
        subjectCode = subjectCode ? { subjectCode } : undefined;
        let find = await model.lms_syllabus_master.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    // { academicYear },
                    // { graduationType },
                    // { streamCode },
                    // { departmentCode },
                    courseCode,
                    year,
                    subjectCode,
                    // { semester },
                    // { section },
                    // { subjectCode },
                    chapter
                ]
            },

            raw: true,
            attributes: ["courseCode", "year", "subjectCode", "chapter", "chapterThumbnail"]
        })
        return res.status(200).json({
            error: false,
            result: find

        })

    }
    catch (error) {
        next(error)
    }
}

exports.chaptersList = async (req, res, next) => {
    try {
        console.log("chaptersList")
        let { organizationId, groupId, institutionId, departmentCode, courseCode, year, semester, section, subjectCode, chapter, academicYear, graduationType, streamCode } = req.body

        chapter = chapter ? { chapter } : undefined
        courseCode = courseCode ? { courseCode } : undefined
        year = year ? { year } : undefined
        subjectCode = subjectCode ? { subjectCode } : undefined
        let find = await model.lms_syllabus_master.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    // { academicYear },
                    // { graduationType },
                    // { streamCode },
                    // { departmentCode },
                    courseCode,
                    year,
                    subjectCode,
                    // { semester },
                    // { section },
                    // { subjectCode },
                    chapter
                ]
            },
            loggin: console.log,
            raw: true,
            attributes: ["departmentCode", "syllabusId", "subjectCode", "chapter", "encryptionKey", 'folderId']


        })

        // console.log(find)

        let videoList = []
        let clinicalVideo = []
        let notesList = []
        let pdfList = []
        let dissectionVideo = []
        // let excelList = []
        for (let i = 0; i < find.length; i++) {

            let details = await model.lms_document_upload.findAll({
                where: {
                    documentId: find[i].syllabusId,
                    isActive: 1
                },
                logging: console.log,
                raw: true,
                attributes: ["topicName", "documentId", "documentName", "contentType", "thumbNailImage", "topicCode", "topicId", "encrypt_index_file", "encrypt_bin_file"],
            })

            for (let j = 0; j < details.length; j++) {

                if (details[j].contentType == "CNTT0001") {
                    videoList.push(details[j])
                    find[i].videoList = videoList
                }
                else if (details[j].contentType == "CNTT0002") {
                    clinicalVideo.push(details[j])
                    find[i].clinicalVideo = clinicalVideo
                } else if (details[j].contentType == "CNTT0004") {
                    pdfList.push(details[j])
                    find[i].notesList = pdfList
                } else if (details[j].contentType == "CNTT0007") {
                    dissectionVideo.push(details[j])
                    find[i].dissectionVideo = dissectionVideo
                } else if (details[j].contentType == "CNTT0003") {
                    notesList.push(details[j])
                    find[i].pptList = notesList
                }

            }

            console.log(find[i].syllabusId, " find[i].syllabusId")
            let findMcqDetails = await model.lms_syllabus_mcq_details.findAll({
                where: {
                    syllabusId: find[i].syllabusId,
                    contentType: "CNTT0006",
                    isActive: 1,
                },
                raw: true
            })
            //console.log(findMcqDetails, "findMcqDetails")
            // let Mcqdata = await model.lms_syllabus_mcq_details.findAll({
            //     where: {
            //         syllabusId: find[i].syllabusId,
            //         contentType:"CNTT0008",
            //         isActive:1,
            //     },
            //     raw: true
            // })




            find[i].topicDetails = details;
            find[i].MCQdetails = findMcqDetails;
            // find[i].questionDetails=Mcqdata;
            if (find[i].videoList) {
                for (let j = 0; j < find[i]?.videoList.length; j++) {
                    let findSubTopicDetails = await model.lms_document_upload_sub_topics.findAll({
                        where: {
                            documentId: find[i].syllabusId,
                            // topicCode: find[i].videoList[j].topicCode,
                            // topicId: find[i].videoList[j].topicId,
                            isActive: 1,
                            isDelete: 0
                        },
                        raw: true
                    })
                    find[i].videoList[j].subtopicsArray = findSubTopicDetails
                }
            }
            if (find[i].dissectionVideo) {
                for (let j = 0; j < find[i]?.dissectionVideo.length; j++) {
                    let findSubTopicDetails = await model.lms_document_upload_sub_topics.findAll({
                        where: {
                            documentId: find[i].syllabusId,
                            // topicCode: find[i].dissectionVideo[j].topicCode,
                            // topicId: find[i].dissectionVideo[j].topicId,
                            isActive: 1,
                            isDelete: 0
                        },
                        raw: true
                    })
                    find[i].dissectionVideo[j].subtopicsArray = findSubTopicDetails
                }
            }

        }
        console.log("start session - old");
        //console.log(find);
        return res.status(200).json({
            error: false,
            result: find
        })

    } catch (error) {
        next(error)
    }
}

function deleteFilesInDirectorySync(directoryPath) {
    try {
        console.log("delete started ")
        const files = fs.readdirSync(directoryPath);
        console.log(`Found ${files.length} items in '${directoryPath}' (Sync)`);
        console.log("delete started " + files)
        files.forEach((file) => {
            const filePath = path.join(directoryPath, file);
            try {
                const stats = fs.statSync(filePath); // Get file stats synchronously
                if (stats.isFile()) {
                    fs.unlinkSync(filePath); // Delete the file synchronously
                    console.log(`Successfully deleted file (sync): ${filePath}`);
                } else if (stats.isDirectory()) {
                    console.log(`Skipping subdirectory (sync): ${filePath}`);
                }
            } catch (unlinkError) {
                console.error(`Failed to delete file (sync): ${filePath}. Error: ${unlinkError.message}`);
            }
        });
        console.log(`Finished attempting to delete files in '${directoryPath}' (Sync).`);

    } catch (error) {
        if (error.code === 'ENOENT') {
            console.error(`Error (sync): Directory not found at '${directoryPath}'`);
        } else {
            console.error(`An unexpected error (sync) occurred:`, error);
        }
    }
}


exports.chaptersList_with_encrypt = async (req, res, next) => {
    try {

        let { organizationId, groupId, institutionId, departmentCode, courseCode, year, semester, section, subjectCode, chapter, academicYear, graduationType, streamCode } = req.body

        // empty temp folder which has  bin and index files
        deleteFilesInDirectorySync("d:\\lms-content\\temp");

        chapter = chapter ? { chapter } : undefined
        courseCode = courseCode ? { courseCode } : undefined
        year = year ? { year } : undefined
        subjectCode = subjectCode ? { subjectCode } : undefined
        let find = await model.lms_syllabus_master.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    // { academicYear },
                    // { graduationType },
                    // { streamCode },
                    // { departmentCode },
                    courseCode,
                    year,
                    subjectCode,
                    // { semester },
                    // { section },
                    // { subjectCode },
                    chapter
                ]
            },
            loggin: console.log,
            raw: true,
            attributes: ["departmentCode", "syllabusId", "subjectCode", "chapter", "encryptionKey", 'folderId']


        })

        console.log(find)

        let videoList = []
        let clinicalVideo = []
        let notesList = []
        let pdfList = []
        let dissectionVideo = []
        // let excelList = []
        for (let i = 0; i < find.length; i++) {

            let details = await model.lms_document_upload.findAll({
                where: {
                    documentId: find[i].syllabusId,
                    isActive: 1
                },
                logging: console.log,
                raw: true,
                attributes: ["topicName", "documentId", "documentName", "contentType", "thumbNailImage", "topicCode", "topicId", "encrypt_index_file", "encrypt_bin_file"],
            })

            for (let j = 0; j < details.length; j++) {

                if (details[j].contentType == "CNTT0001") {
                    videoList.push(details[j])
                    find[i].videoList = videoList
                }
                else if (details[j].contentType == "CNTT0002") {
                    clinicalVideo.push(details[j])
                    find[i].clinicalVideo = clinicalVideo
                } else if (details[j].contentType == "CNTT0004") {
                    pdfList.push(details[j])
                    find[i].notesList = pdfList
                } else if (details[j].contentType == "CNTT0007") {
                    dissectionVideo.push(details[j])
                    find[i].dissectionVideo = dissectionVideo
                } else if (details[j].contentType == "CNTT0003") {
                    notesList.push(details[j])
                    find[i].pptList = notesList
                }

            }

            console.log(find[i].syllabusId, " find[i].syllabusId")
            let findMcqDetails = await model.lms_syllabus_mcq_details.findAll({
                where: {
                    syllabusId: find[i].syllabusId,
                    contentType: "CNTT0006",
                    isActive: 1,
                },
                raw: true
            })
            console.log(findMcqDetails, "findMcqDetails")
            // let Mcqdata = await model.lms_syllabus_mcq_details.findAll({
            //     where: {
            //         syllabusId: find[i].syllabusId,
            //         contentType:"CNTT0008",
            //         isActive:1,
            //     },
            //     raw: true
            // })




            find[i].topicDetails = details;
            find[i].MCQdetails = findMcqDetails;
            // find[i].questionDetails=Mcqdata;
            if (find[i].videoList) {
                for (let j = 0; j < find[i]?.videoList.length; j++) {
                    let findSubTopicDetails = await model.lms_document_upload_sub_topics.findAll({
                        where: {
                            documentId: find[i].syllabusId,
                            // topicCode: find[i].videoList[j].topicCode,
                            // topicId: find[i].videoList[j].topicId,
                            isActive: 1,
                            isDelete: 0
                        },
                        raw: true
                    })
                    find[i].videoList[j].subtopicsArray = findSubTopicDetails
                }
            }
            if (find[i].dissectionVideo) {
                for (let j = 0; j < find[i]?.dissectionVideo.length; j++) {
                    let findSubTopicDetails = await model.lms_document_upload_sub_topics.findAll({
                        where: {
                            documentId: find[i].syllabusId,
                            // topicCode: find[i].dissectionVideo[j].topicCode,
                            // topicId: find[i].dissectionVideo[j].topicId,
                            isActive: 1,
                            isDelete: 0
                        },
                        raw: true
                    })
                    find[i].dissectionVideo[j].subtopicsArray = findSubTopicDetails
                }
            }

        }
        console.log("start session");
        //console.log(find);
        //console.log(find[0].videoList[0]);
        return res.status(200).json({
            error: false,
            result: find
        })

    } catch (error) {
        next(error)
    }
}

exports.generalRepoDetails = async (req, res, next) => {
    try {
        let { organizationId, groupId, institutionId, subjectCode, topicId, topicCode, isGeneral } = req.body;

        // Fetching syllabus details including the folderId from lms_syllabus_master
        let find = await model.lms_syllabus_master.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { subjectCode },
                    { isActive: 1 }
                ]
            },
            raw: true
        });

        let pdfList = [];

        let typeContent = ''
        if (isGeneral == 1) {
            typeContent = "CNTT0009";
        } else if (isGeneral == 0) {
            typeContent = "CNTT00010";
        }
        for (let i = 0; i < find.length; i++) {
            // Fetching document details for each syllabus
            let details = await model.lms_document_upload.findAll({
                where: {
                    documentId: find[i].syllabusId,
                    isActive: 1
                },
                raw: true,
                attributes: ["topicName", "documentId", "documentName", "contentType", "topicCode", "topicId"]
            });

            for (let j = 0; j < details.length; j++) {
                // Check for content type and topicId/topicCode filtering
                if (details[j].contentType === typeContent && ((!topicId || details[j].topicId === topicId) && (!topicCode || details[j].topicCode === topicCode))) {
                    // Include the folderId in the pdfList results
                    pdfList.push({
                        ...details[j],  // Spread the current document details
                        folderId: find[i].folderId,  // Add folderId from the lms_syllabus_master record
                        directoryPath: path.join(`${envConfig.FILE_STORAGE}`, `${find[i].folderId}`)  // Add folderId from the lms_syllabus_master record
                    });
                }
            }
        }

        // Return the response with folderId included in the documents
        return res.status(200).json({
            error: false,
            result: pdfList
        });

    } catch (error) {
        next(error);
    }
};


exports.getVideoSubtopics = async (req, res, next) => {
    try {
        const { documentId, organizationId, groupId, institutionId } = req.body

        let find = await model.lms_document_upload_sub_topics.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { documentId },
                    { isActive: 1 },
                    { isDelete: 0 }
                ]
            },
            raw: true,
            logging: console.log,


        })
        return res.status(200).json({
            error: false,
            result: find
        })
    } catch (error) {
        next(error)
    }
}



exports.unloadVideoFile = async (req, res, next) => {
    try {

        const { fileName, folderId, id, syllabusId, uploadedFilePath, topicId, topicCode, organizationId, institutionId, groupId } = req.body



        const uploadDir = envConfig.FILE_STORAGE
        console.log("unloadVideoFile " + uploadedFilePath)
        fs.unlink(uploadedFilePath, (err => {
            if (err) {
                // console.log('Error deleting file after sending mail', err)
            }
            else {
                // console.log('Successfully deleted file after sending mail')
            }
        }))

        if (id) {

            let update = await model.lms_document_upload.update({
                isActive: 0, isDeleted: 1,

            }, {
                where: {
                    [Op.and]: [
                        { id },
                        { documentId: syllabusId },
                        { organizationId },
                        { groupId },
                        { institutionId },
                    ]
                }
            })

            update = await model.lms_document_upload_sub_topics.update({
                isActive: 0, isDeleted: 1,
            },
                {
                    where: {
                        [Op.and]: [
                            { documentId: syllabusId },
                            { topicCode },
                            { topicId },
                            { organizationId },
                            { groupId },
                            { institutionId },
                        ]
                    }
                })
        }


        return res.status(200).json({
            error: false,
            message: "Video deleted successfully"
        })





    } catch (error) {
        next(error)
    }
}

const GENERAL_COLUMNS = ['id', 'groupId', 'organizationId', 'institutionId', 'formCode', 'terminalId', 'createdAt', 'updatedAt', 'userId', 'isActive', 'isDeleted'];
const MCQRemoveList = [...GENERAL_COLUMNS, 'syllabusId', 'questionId', 'topicCode']
const subTopicsRemoveList = [...GENERAL_COLUMNS, 'documentId', 'topicCode', 'topicId', 'thumbNailImage', 'subTopicId', 'isDelete']


function removeGeneralColumns(tableArray, generalColumnsArray) {


    for (let i = 0; i < tableArray.length; i++) {
        for (let j = 0; j < generalColumnsArray.length; j++) {
            if (tableArray[i] === generalColumnsArray[j]) {
                tableArray.splice(i, 1);
                i--;
            }
        }
    }
    return tableArray;
}


function fetchEmpAttendanceColumns() {

    let mcqArray = Object.keys(model.lms_syllabus_mcq_details.tableAttributes)

    mcqArray = removeGeneralColumns(mcqArray, MCQRemoveList).map(columnName => "MCQ-" + columnName);

    let completeAttendanceArray = [mcqArray]

    completeAttendanceArray = completeAttendanceArray.flat()
    return {
        completeAttendanceArray,
        mcqArray,
    }
}

function fetchSubTopicColumn() {
    let subtopicsArray = Object.keys(model.lms_document_upload_sub_topics.tableAttributes)

    subtopicsArray = removeGeneralColumns(subtopicsArray, subTopicsRemoveList).map(columnName => columnName);

    let completeSubTopicArray = [subtopicsArray]

    completeSubTopicArray = completeSubTopicArray.flat();

    return {
        completeSubTopicArray,
        subtopicsArray
    }
}


exports.MCQColumns = async (req, res, next) => {
    try {

        let { completeAttendanceArray } = fetchEmpAttendanceColumns()

        return res.send({
            error: false,
            message: "list of columns",
            result: completeAttendanceArray,
            count: completeAttendanceArray.length,
        })


    } catch (error) {
        next(error)
    }
}

exports.subTopicsColumns = async (req, res, next) => {
    try {
        let { completeSubTopicArray } = fetchSubTopicColumn();

        return res.send({
            error: false,
            message: "list of columns",
            result: completeSubTopicArray,
            count: completeSubTopicArray.length,
        })

    } catch (error) {
        next(error)
    }
}

exports.MCQexcelUpload = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        let { file, organizationId, institutionId, groupId, userId, formCode, syllabusId, contentType, topicName } = req.body;
        let terminalId = "10.10.10.64"
        // await getRemoteAddres(req).then(res => {
        //     terminalId = res
        // })

        let findLatestId = await model.lms_document_upload.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { documentId: syllabusId }
                ]
            },
            order: [
                ["id", "DESC"]
            ],
            attributes: ["topicCode"],
            transaction,
        })
        let topicID
        if (findLatestId) {
            topicID = findLatestId.topicCode ? Number((findLatestId.topicCode).replace(/\D/g, '')) + 1 : 1
        } else {
            topicID = 1
        }
        // let latestId = findLatestId?.topicCode ? findLatestId?.topicCode + 1 : 1

        const noOfZero = zeros(topicID, 4);

        let topicCode = `TT${noOfZero}${topicID}`;

        let findLatestTopicCode = await model.lms_document_upload.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { documentId: syllabusId },
                    { topicCode: topicCode }
                ]
            },
            transaction,
            order: [
                ["topicId", "DESC"]
            ],
            attributes: ["topicId"],
            // transaction
        })
        // console.log(findLatestTopicCode, "findLatestTopicCode")
        let topicIdNew
        if (findLatestTopicCode) {
            topicIdNew = findLatestTopicCode.topicId ? findLatestTopicCode.topicId + 1 : 1
        } else {
            topicIdNew = 1
        }

        topicId = topicIdNew;
        let create = await model.lms_document_upload.create({
            organizationId,
            groupId,
            institutionId,
            userId,
            terminalId,
            formCode,
            documentId: syllabusId,
            contentType,
            topicName,
            topicCode: topicCode,
            topicId: topicId
        },
            {
                transaction
            }
        )

        if (!file?.length || !file?.[0]?.files?.[0]) {
            throw new Error("File not recieved!");
        }




        const excelFileData = file?.[0]?.files?.[0].split(';base64,').pop();

        let workbook = XLSX.read(excelFileData, {
            type: "base64"
        });

        if (!workbook?.SheetNames?.length) {
            throw new Error("No sheets found!")
        }

        const sheetName = workbook?.SheetNames?.[0];

        let XL_row_object = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName])


        if (!XL_row_object?.length) {
            throw new Error("No records to insert!")
        }

        // Generating bulk create arrays

        let
            mcqBulkArray = []


        let generalDataObject = { organizationId, institutionId, groupId, userId, formCode, syllabusId, topicCode };

        async function addRecordToTable(mainArrayObject, tableColumnArray, tableArray, tableNamePrefix) {
            let newObject = {};


            tableColumnArray.forEach(colName => {
                newObject[colName.replace(tableNamePrefix + "-", "")] = mainArrayObject[colName];
            })



            Object.assign(newObject, generalDataObject);
            tableArray.push(newObject);


        }

        let {
            mcqArray,
        } = fetchEmpAttendanceColumns();


        for (let i = 0; i < XL_row_object.length; i++) {
            addRecordToTable(XL_row_object[i], mcqArray, mcqBulkArray, "MCQ");
        }

        for (let j = 0; j < mcqBulkArray.length; j++) {

            let find = await model.lms_syllabus_mcq_details.findOne({
                where: {
                    syllabusId,
                    isActive: 1
                },
                raw: true,
                attributes: [
                    "questionId"
                ],
                order: [
                    ["questionId", "DESC"]
                ],
                transaction
            })

            let questionId = find ? find.questionId + 1 : 1

            mcqBulkArray[j].questionId = (questionId + j)
            mcqBulkArray[j].terminalId = terminalId
            mcqBulkArray[j].contentType = req.body.contentType


        }



        console.log("mcqBulkArray", mcqBulkArray);
        let bulkCreationPromise = [];

        bulkCreationPromise[0] = model.lms_syllabus_mcq_details.bulkCreate(
            mcqBulkArray, {
            transaction
        });

        let bulkCreation = await Promise.all(bulkCreationPromise);

        await transaction.commit();
        return res.send({
            error: false,
            message: "MCQ's uploded successfully!",
            result: bulkCreation,
        });


    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}

exports.fetchMCQDetails = async (req, res, next) => {
    try {
        let { organizationId, institutionId, groupId, topicCode, syllabusId } = req.body

        let mcqDetails = await model.lms_syllabus_mcq_details.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId },
                    { topicCode },
                    { syllabusId },
                    { isActive: 1 }
                ]
            }
        })
        return res.status(200).json({
            error: false,
            result: mcqDetails
        })
    } catch (error) {
        next(error)
    }
}

exports.removePerticularMCQ = async (req, res, next) => {
    const transaction = await sequelizeTransaction()

    try {
        let { organizationId, institutionId, groupId, topicCode, syllabusId, questionId, isActive, isDeleted } = req.body

        let findIfExist = await model.lms_syllabus_mcq_details.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { topicCode },
                    { syllabusId },
                    { questionId }
                ]
            },
            transaction
        })

        if (!findIfExist) {
            await transaction.rollback()
            return res.status(200).json({
                error: true,
                message: "No details found"
            })
        } else {
            let update

            update = await model.lms_syllabus_mcq_details.update({
                isActive, isDeleted
            }, {
                where: {
                    [Op.and]: [
                        { organizationId },
                        { groupId },
                        { institutionId },
                        { topicCode },
                        { syllabusId },
                        { questionId }
                    ]
                },
                transaction
            })
            await transaction.commit()
            return res.status(200).json({
                error: false,
                message: "Deleted Successfully"
            })

        }
    }
    catch (error) {
        next(error)
    }
}

exports.removeMCQ = async (req, res, next) => {
    const transaction = await sequelizeTransaction()

    try {
        let { organizationId, institutionId, groupId, topicCode, syllabusId, isActive, isDeleted } = req.body

        let findIfExist = await model.lms_document_upload.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { topicCode },
                    { documentId: syllabusId },
                    { isActive: 1 },
                ]
            },
            transaction
        })

        if (!findIfExist) {
            await transaction.rollback()
            return res.status(200).json({
                error: true,
                message: "No details found"
            })
        } else {
            let update
            update = await model.lms_document_upload.update({
                isActive, isDelete: isDeleted
            }, {
                where: {
                    [Op.and]: [
                        { organizationId },
                        { groupId },
                        { institutionId },
                        { topicCode },
                        { documentId: syllabusId },
                    ]
                },
                transaction
            })
            update = await model.lms_syllabus_mcq_details.update({
                isActive, isDeleted
            }, {
                where: {
                    [Op.and]: [
                        { organizationId },
                        { groupId },
                        { institutionId },
                        { topicCode },
                        { syllabusId },
                    ]
                },
                transaction
            })

            await transaction.commit()
            return res.status(200).json({
                error: false,
                message: "Deleted Successfully"
            })
        }
    }
    catch (error) {

    }
}

exports.createSubtopics = async (req, res, next) => {
    const transaction = await sequelizeTransaction()

    try {
        let terminalId;
        await getRemoteAddres(req).then(function (res) {
            terminalId = res
        });

        const validate = await videoSubTopics.validateAsync(req.body);

        for (let i = 0; i < validate.subtopicDetails.length; i++) {
            let findLatestTopicCode = await model.lms_document_upload_sub_topics.findOne({
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId },
                        { documentId: validate.documentId },
                        { topicCode: validate.topicCode },
                        { topicId: validate.topicId }
                    ]
                },
                transaction,
                order: [
                    ["subTopicId", "DESC"]
                ],
                attributes: ["subTopicId"],
                // transaction
            })
            let topicIdNew
            if (findLatestTopicCode) {
                topicIdNew = findLatestTopicCode.subTopicId ? findLatestTopicCode.subTopicId + 1 : 1
            } else {
                topicIdNew = 1
            }
            validate.subTopicId = topicIdNew;
            if (validate.subtopicDetails[i]?.id && validate.subtopicDetails[i].subTopicId) {
                let create = await model.lms_document_upload_sub_topics.update(
                    {
                        organizationId: validate.organizationId,
                        groupId: validate.groupId,
                        institutionId: validate.institutionId,
                        documentId: validate.documentId,
                        topicCode: validate.topicCode,
                        topicId: validate.topicId,
                        subTopicName: validate.subtopicDetails[i].subTopicName,
                        thumbNailImage: validate.subtopicDetails[i].thumbNailImage,
                        oldSubTopicid: validate.subtopicDetails[i].oldSubTopicid,
                        userId: validate.userId,
                        terminalId,
                        formCode: validate.formCode,
                        startTime: validate.subtopicDetails[i].startTime,
                        endTime: validate.subtopicDetails[i].endTime
                    },
                    {
                        where: {
                            [Op.and]: [
                                { organizationId: validate.organizationId },
                                { groupId: validate.groupId },
                                { institutionId: validate.institutionId },
                                { topicCode: validate.topicCode },
                                { subTopicId: validate.subtopicDetails[i].subTopicId },
                                { topicId: validate.topicId },
                                { id: validate.subtopicDetails[i].id },
                            ]
                        },
                        transaction
                    })
            } else {
                let create = await model.lms_document_upload_sub_topics.create({
                    organizationId: validate.organizationId,
                    groupId: validate.groupId,
                    institutionId: validate.institutionId,
                    documentId: validate.documentId,
                    topicCode: validate.topicCode,
                    topicId: validate.topicId,
                    subTopicName: validate.subtopicDetails[i].subTopicName,
                    thumbNailImage: validate.subtopicDetails[i].thumbNailImage,
                    oldSubTopicid: validate.subtopicDetails[i].oldSubTopicid,
                    userId: validate.userId,
                    subTopicId: validate.subTopicId,
                    terminalId,
                    formCode: validate.formCode,
                    startTime: validate.subtopicDetails[i].startTime,
                    endTime: validate.subtopicDetails[i].endTime
                    // ...validate, terminalId, ...validate.subtopicDetails[i]
                }, { transaction, logging: console.log })
            }
        }

        await transaction.commit()
        return res.status(200).json({
            error: false,
            message: "Subtopic Details Created Successfully"
        })

    } catch (error) {
        // console.log(error)
        next(error)
    }
}

exports.viewSubtopisDetails = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        let { organizationId, institutionId, groupId, topicCode, syllabusId, topicId } = req.body

        let findIfExist = await model.lms_document_upload_sub_topics.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { topicCode },
                    { documentId: syllabusId },
                    { topicId },
                    { isActive: 1 },
                    { isDelete: 0 },
                ]
            },
            transaction,
            attributes: ["id", "organizationId", "groupId", "institutionId", "documentId", "topicCode", "topicId", "subTopicId", "subTopicName", "thumbNailImage", "oldSubTopicid", "startTime", "endTime"],
        })

        if (findIfExist) {
            return res.status(200).json({
                error: false,
                result: findIfExist
            })
        } else {
            await transaction.rollback()
            return res.status(200).json({
                error: true,
                message: "Data Not Found"
            })
        }

    } catch (error) {
        next(error)
    }
}

exports.removeSingleSubtopic = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        let { organizationId, institutionId, groupId, topicCode, syllabusId, topicId, subTopicId, isActive, isDeleted } = req.body

        let findIfExist = await model.lms_document_upload_sub_topics.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { topicCode },
                    { documentId: syllabusId },
                    { topicId },
                    { subTopicId },
                ]
            },
            transaction
        })

        if (!findIfExist) {
            await transaction.rollback()
            return res.status(200).json({
                error: true,
                message: "No details found"
            })
        } else {
            update = await model.lms_document_upload_sub_topics.update({
                isActive, isDelete: isDeleted
            }, {
                where: {
                    [Op.and]: [
                        { organizationId },
                        { groupId },
                        { institutionId },
                        { topicCode },
                        { documentId: syllabusId },
                        { topicId },
                        { subTopicId },
                    ]
                },
                transaction
            })
            await transaction.commit()
            return res.status(200).json({
                error: false,
                message: "Successfully Updated"
            })
        }

    } catch (error) {
        next(error)
    }
}