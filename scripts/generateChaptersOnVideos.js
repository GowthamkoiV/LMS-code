const fs = require('fs')
const path = require('path');
const express = require('express');
const router = express.Router();

const model = require('../src/models/index');
const { sequelizeTransaction } = require('../src/services/sequelizeTransaction.service');
const { Op } = require('sequelize');
const zeros = require('../src/services/noOfZero')
const multer = require('multer')
const VideoEncryptor = require('../src/services/videoEncryptor');
const videoEncryptor = new VideoEncryptor();
// const FIND_SYLLABUS_CODE = require("../services/findSyllabusCode")






function createDynamicDirectory(directoryPath) {
    // Normalize the path to handle different separators and formats
    const normalizedPath = path.normalize(directoryPath);

    // Check if the directory already exists
    if (fs.existsSync(normalizedPath)) {
        console.log(`Directory "${normalizedPath}" already exists.`);
        return;
    }

    // Create the directory recursively
    fs.mkdirSync(normalizedPath, { recursive: true });
    console.log(`Directory "${normalizedPath}" created successfully.`);
}

async function FIND_SYLLABUS_CODE({ fileObj, transaction }) {
    console.log(fileObj);
    let findCode = await model.lms_syllabus_master.findOne({

        where: {
            [Op.and]: [
                { organizationId: fileObj.organizationId },
                { groupId: fileObj.groupId },
                { institutionId: fileObj.groupId },
                // { departmentCode: fileObj.departmentCode },
                { courseCode: fileObj.courseCode },
                { year: fileObj.year },
                // { semester: fileObj.semester },
                // { section: fileObj.section },
                { subjectCode: fileObj.subjectCode },
                { chapter: fileObj.chapter },
                { syllabusId: fileObj.syllabusId }
            ]
        },
        raw: true,
        transaction
        // attributes: ["folderId"]
    })



    const folderId = findCode.folderId

    return folderId
}

async function generateChapters(req, res, next,) {

    const currentSubjectPath = 'C:/Users/Public/LmsSubjectSource/';
    const destinationSubjectPath = 'C:/Users/Public/LmsSubjectDest/';
    const subjectCode = '';

    const chapterVideoFilesList = fs.readdirSync(currentSubjectPath);

    
    

    

    for (const fileName of chapterVideoFilesList) {

        
        const chapterName = fileName.replace('.mp4', '');

        let validate = {
            departmentCode: "MED",
            academicYear: "2003-2003",
            graduationType: "GDTY0001",
            courseCode: "CR0004",
            year: "CLS0004",
            semester: "SM0001",
            section: "SC0002",
            chapter: chapterName,
            subjectCode: "SUB00015",
            streamCode: "SCL0001",
            encryptionKey: "12345",
            organizationId: 1,
            groupId: 1,
            institutionId: 1,
            chapterThumbnail: "",
            userId: "LMS0001",
            formCode: "PG0001",
            contentType: "CNTT0001"

        }
        const terminalId = "SCRIPT";

        // Chapter creation logic

        const transaction = await sequelizeTransaction();
        try {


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
            });

            
            console.log(findLatestId?.dataValues?.id);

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
                        
                    ]
                },
                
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

            }, { transaction });

            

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

            let directoryPath = path.join(`${destinationSubjectPath}`, `${validate.folderId}`)

            createDynamicDirectory(directoryPath)

            /* END FOLDERS CREATED */



            const fileObj = {
                departmentCode: "MED",
                institutionId: 1,
                organizationId: 1,
                groupId: 1,
                academicYear: "2003-2003",
                graduationType: "GDTY0001",
                courseCode: "CR0004",
                year: "CLS0004",
                semester: "SM0001",
                section: "SC0002",
                subjectCode: "SUB00015",
                chapter: chapterName,
                encryptionKey: "12345",
                contentType: "CNTT0001",
                streamCode: "SCL0001",
                syllabusId: validate.syllabusId,
            }
            let folderCode = await FIND_SYLLABUS_CODE({ fileObj, transaction })

            const currentFilePath = path.join(currentSubjectPath, fileName);

            const encryptedFilePath = path.join(`${destinationSubjectPath}`, `${folderCode}`, `${fileName}`);

            console.log(encryptedFilePath, "encryptedFilePath")

            if (fileObj.contentType == "CNTT0001" || fileObj.contentType == "CNTT0007") {
                videoEncryptor.encryptVideo(currentFilePath, fileObj.encryptionKey, encryptedFilePath)

                // fs.unlink(currentFilePath, (err => {
                //     if (err) {
                //         console.log('Error deleting file after sending mail', err)
                //     }
                //     else {
                //         console.log('Successfully deleted file after sending mail')
                //     }
                // }))

                console.log("VIDEO ENCRYPTED AND SAVE : ", encryptedFilePath)
            } else {
                throw new Error("NOT VIDEO")
            }


            const validateFileUpload = {
                departmentCode: "MED",
                academicYear: "2025-2025",
                graduationType: "GDTY0001",
                courseCode: "CR0004",
                year: "CLS0001",
                semester: "SM0001",
                section: "SC0001",
                chapter: chapterName,
                subjectCode: "SUB00010",
                streamCode: "SCL0001",
                encryptionKey: validate.encryptionKey,
                // id: 32,
                syllabusId: validate.syllabusId,
                organizationId: 1,
                groupId: 1,
                institutionId: 1,
                userId: "LMS0001",
                formCode: "PG0001",
                mcqData: [],
                documentDetails: [
                    {
                        topicName: fileName.split('.')[0],
                        fileType: "mp4",
                        filePath: encryptedFilePath,
                        documentName: fileName,
                        contentType: "CNTT0001",
                        thumbNailImage: ""
                    },
                ]
            }



            for (let i = 0; i < validateFileUpload.documentDetails.length; i++) {
                let findLatestId = await model.lms_document_upload.findOne({
                    where: {
                        [Op.and]: [
                            { organizationId: validateFileUpload.organizationId },
                            { groupId: validateFileUpload.groupId },
                            { institutionId: validateFileUpload.institutionId },
                            { documentId: validateFileUpload.syllabusId }
                        ]
                    },
                    order: [
                        ["id", "DESC"]
                    ],
                    attributes: ["topicCode"],
                    transaction
                })

                let topicID;
                if (findLatestId) {
                    topicID = Number((findLatestId.topicCode).replace(/\D/g, '')) + 1
                } else {
                    topicID = 1;
                }
                const noOfZero = zeros(topicID, 4);

                validateFileUpload.topicCode = `TT${noOfZero}${topicID}`;

                let findLatestTopicCode = await model.lms_document_upload.findOne({
                    where: {
                        [Op.and]: [
                            { organizationId: validateFileUpload.organizationId },
                            { groupId: validateFileUpload.groupId },
                            { institutionId: validateFileUpload.institutionId },
                            { documentId: validateFileUpload.syllabusId },
                            { topicCode: validateFileUpload.topicCode }
                        ]
                    },

                    transaction,
                    order: [
                        ["topicId", "DESC"]
                    ],
                    attributes: ["topicId"],
                    // transaction

                })
                console.log("topicID");
                console.log(findLatestTopicCode, "findLatestTopicCode");
                let topicIdNew
                if (findLatestTopicCode) {
                    topicIdNew = findLatestTopicCode.topicId ? findLatestTopicCode.topicId + 1 : 1
                } else {
                    topicIdNew = 1
                }

                validateFileUpload.topicId = topicIdNew;

                // if (validateFileUpload.documentDetails[i].id) {

                //     let create = await model.lms_document_upload.update({
                //         ...validateFileUpload.documentDetails[i],
                //         terminalId
                //     }, {
                //         where: {
                //             [Op.and]: [
                //                 { organizationId: validateFileUpload.organizationId },
                //                 { groupId: validateFileUpload.groupId },
                //                 { institutionId: validateFileUpload.institutionId },
                //                 { id: validateFileUpload.documentDetails[i].id },
                //                 { documentId: validateFileUpload.syllabusId }
                //             ]
                //         },
                //         transaction
                //     })
                // } else {
                console.log("CREATE")
                let create = await model.lms_document_upload.create({
                    //...validateFileUpload, 
                    organizationId: validateFileUpload.organizationId,
                    institutionId: validateFileUpload.institutionId,
                    groupId: validateFileUpload.groupId,
                    userId: validateFileUpload.userId,
                    formCode: validateFileUpload.formCode,
                    ...validateFileUpload.documentDetails[i],
                    documentId: validateFileUpload.syllabusId,
                    topicCode: validateFileUpload.topicCode,
                    topicId: validateFileUpload.topicId,
                    terminalId
                }, { transaction })
                // }
            }


            await transaction.commit();

        } catch (error) {
            await transaction.rollback();
            throw new Error("ERROR OCCURED")
        }
    }


}

generateChapters();