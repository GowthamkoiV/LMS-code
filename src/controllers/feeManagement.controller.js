const model = require('../models/index')
const sequelize = require('../models/index').sequelize
const { Op } = require('sequelize')
const { feeMaster, feePackage, studentFeeLink, feeCollection } = require('../validation/feeManagement.validation')
const { validateAsync } = require('@hapi/joi/lib/base')
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service')
const { getRemoteAddres } = require('../services/utilsServices')
const zeros = require("../services/noOfZero")
const GENERATE_FEE_TRANSACTION_NUMBER = require('../services/generateFeeDocumentNumber')
const GENERATE_VOUCHER_NUMBER = require('../services/generateVoucherNumber')
const { link } = require('pdfkit')
const adjustAmount = require('../services/adjustAmount')
const { QueryTypes } = require("sequelize")



exports.checkExistingFee = async (req, res, next) => {
    try {

        const { organizationId, institutionId, groupId, feeCode } = req.body

        let findIfDataExist = await model.lms_fee_master.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId },
                    { feeCode }
                ]
            }
        })

        if (findIfDataExist) {
            return res.status(200).json({
                error: true,
                message: `"${feeCode}"already exist.Kindly choose another Name`
            })
        }

    } catch (error) {
        next(error)
    }
}

exports.createFeeMaster = async (req, res, next) => {
    let transaction = await sequelizeTransaction()
    try {

        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });

        let message = ""

        let validate = await feeMaster.validateAsync(req.body)

        if (!validate.id) {
            let create = await model.lms_fee_master.create({
                ...validate, terminalId
            }, { transaction })

            message = "created successfully"
        } else {
            let create = await model.lms_fee_master.update({
                ...validate, terminalId
            }, {
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId },
                        { feeCode: validate.feeCode },
                        { id: validate.id }
                    ]
                },
                transaction
            })
            message = "updated successfully"
        }

        await transaction.commit()
        return res.status(200).json({
            error: false,
            message
        })



    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}


exports.feeMasterList = async (req, res, next) => {
    try {

        let { organizationId, groupId, institutionId, feeType, feeGroup, feeClass, feeName, columns, isDropDown } = req.body

        if (isDropDown == 1) {

            feeType = feeType ? { feeType } : undefined
            feeGroup = feeGroup ? { feeGroup } : undefined
            feeClass = feeClass ? { feeClass } : undefined
            feeName = feeName ? { feeName } : undefined
        } else {

            let searchObject = {};
            columns?.forEach((columnItem) => {
                if (columnItem?.searchable && columnItem?.search?.value) {
                    Object.assign(searchObject, { [columnItem?.data]: columnItem?.search?.value });
                }
            })

            feeType = searchObject?.feeType ? searchObject?.feeType : feeType;
            feeGroup = searchObject?.feeGroup ? searchObject?.feeGroup : feeGroup;
            feeClass = searchObject?.feeClass ? searchObject?.feeClass : feeClass;
            feeName = searchObject?.feeName ? searchObject?.feeName : feeName;



            feeType = feeType ? sequelize.where(sequelize.col("feeTypeValue.applicationCodeDesc"), 'LIKE', `%${feeType}%`) : undefined
            feeGroup = feeGroup ? sequelize.where(sequelize.col("feeGroupValue.applicationCodeDesc"), 'LIKE', `%${feeGroup}%`) : undefined
            feeClass = feeClass ? sequelize.where(sequelize.col("feeClassValue.applicationCodeDesc"), 'LIKE', `%${feeClass}%`) : undefined
            feeName = feeName ? sequelize.where(sequelize.col("lms_fee_master.feeName"), 'LIKE', `%${feeName}%`) : undefined
        }

        let list = await model.lms_fee_master.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { isActive: 1 },
                    feeType,
                    feeClass,
                    feeGroup,
                    feeName
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "feeTypeValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "feeClassValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "feeGroupValue",
                    required: false,
                    attributes: []
                },
            ],
            attributes: {
                include: [
                    [sequelize.col("feeTypeValue.applicationCodeDesc"), "feeTypeVal"],
                    [sequelize.col("feeClassValue.applicationCodeDesc"), "feeClassVal"],
                    [sequelize.col("feeGroupValue.applicationCodeDesc"), "feeGroupVal"]
                ]
            },
            order: [
                ["id", "DESC"]
            ]
        })

        return res.status(200).json({
            error: false,
            result: list,
            count: list.length
        })

    } catch (error) {
        next(error)
    }
}

exports.feeMasterById = async (req, res, next) => {
    try {

        const { organizationId, groupId, institutionId, id } = req.body

        let list = await model.lms_fee_master.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { id }
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "feeTypeValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "feeClassValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "feeGroupValue",
                    required: false,
                    attributes: []
                },
            ],
            attributes: {
                include: [
                    [sequelize.col("feeTypeValue.applicationCodeDesc"), "feeTypeVal"],
                    [sequelize.col("feeClassValue.applicationCodeDesc"), "feeClassVal"],
                    [sequelize.col("feeGroupValue.applicationCodeDesc"), "feeGroupVal"]
                ]
            },
        })

        return res.status(200).json({
            error: false,
            result: list
        })

    } catch (error) {
        next(error)
    }
}


exports.inActiveFeePackageDetails = async (req, res, next) => {
    try {

        const { organizationId, groupId, institutionId, packageCode, serialNumber, id, isActive, isDeleted } = req.body

        let update = await model.lms_fee_package_detail.update({
            isActive, isDeleted
        }, {
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { packageCode },
                    { serialNumber },
                    { id }
                ]
            }
        })

        return res.status(200).json({
            error: false,
            message: "Deactivated successfully"
        })

    } catch (error) {
        next(error)
    }
}

//FEE PACKAGE

exports.createFeePackage = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });

        let validate = await feePackage.validateAsync(req.body)

        let findCode = await model.lms_fee_package_header.findOne({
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
            raw: true,
            attributes: ["id"]
        })

        let latestId = findCode?.id ? findCode?.id + 1 : 1
        const noOfZero = zeros(latestId, 4);

        let packageCode = `FPS${noOfZero}${latestId}`

        let create = await model.lms_fee_package_header.create({
            ...validate,
            packageCode,
            terminalId
        }, { transaction })

        for (let i = 0; i < validate.packageDetails.length; i++) {

            let generateSerialNumber = await model.lms_fee_package_detail.unscoped().findOne({
                where: {
                    packageCode: packageCode
                },
                transaction,
                raw: true,
                order: [
                    ["serialNumber", "DESC"]
                ],
                attributes: ["serialNumber"]
            })


            let serialNumber = generateSerialNumber?.serialNumber ? generateSerialNumber?.serialNumber + 1 : 1



            let create = await model.lms_fee_package_detail.create({
                ...validate,
                ...validate.packageDetails[i],
                serialNumber,
                packageCode,
                terminalId,
            }, { transaction })
        }

        await transaction.commit()
        return res.status(200).json({
            error: false,
            message: "Fee package creatd successfully!"
        })


    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}


exports.updateFeePacakage = async (req, res, next) => {

    const transaction = await sequelizeTransaction()
    try {

        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });


        let validate = await feePackage.validateAsync(req.body)

        let update = await model.lms_fee_package_header.update({
            ...validate
        }, {
            where: {
                [Op.and]: [
                    { organizationId: validate.organizationId },
                    { groupId: validate.groupId },
                    { institutionId: validate.institutionId },
                    { packageCode: validate.packageCode },
                    { id: validate.id }
                ]
            },
            transaction
        })



        for (let i = 0; i < validate.packageDetails.length; i++) {


            if (validate.packageDetails[i].id) {

                let update = await model.lms_fee_package_detail.update({
                    ...validate,
                    ...validate.packageDetails[i],
                    terminalId
                }, {
                    where: {
                        [Op.and]: [
                            { organizationId: validate.organizationId },
                            { groupId: validate.groupId },
                            { institutionId: validate.institutionId },
                            { packageCode: validate.packageCode },
                            { id: validate.packageDetails[i].id }
                        ]
                    },
                    transaction
                })
            } else {


                let generateSerialNumber = await model.lms_fee_package_detail.unscoped().findOne({
                    where: {
                        packageCode: validate.packageCode
                    },
                    raw: true,
                    order: [
                        ["serialNumber", "DESC"]
                    ],
                    attributes: ["serialNumber"]
                })



                let serialNumber = generateSerialNumber?.serialNumber ? generateSerialNumber?.serialNumber + 1 : 1


                delete validate.id
                let create = await model.lms_fee_package_detail.create({
                    ...validate,
                    ...validate.packageDetails[i],
                    packageCode: validate.packageCode,
                    serialNumber,
                    terminalId
                }, {
                    transaction
                })


            }


        }

        await transaction.commit()
        return res.status(200).json({
            error: false,
            message: "updated successfully!"
        })


    } catch (error) {
        // console.log(error)
        await transaction.rollback()
        next(error)
    }
}


exports.feePackageList = async (req, res, next) => {
    try {

        let { organizationId, groupId, institutionId, columns, graduationTypeDesc, graduationDesc, courseName, yearDesc, semesterDesc, departmentName, packageName, academicYear } = req.body

        let searchObject = {};
        columns?.forEach((columnItem) => {
            if (columnItem?.searchable && columnItem?.search?.value) {
                Object.assign(searchObject, { [columnItem?.data]: columnItem?.search?.value });
            }
        })

        graduationTypeDesc = searchObject?.graduationTypeDesc ? searchObject?.graduationTypeDesc : graduationTypeDesc;
        graduationDesc = searchObject?.graduationDesc ? searchObject?.graduationDesc : graduationDesc;
        courseName = searchObject?.courseName ? searchObject?.courseName : courseName;
        yearDesc = searchObject?.yearDesc ? searchObject?.yearDesc : yearDesc;
        semesterDesc = searchObject?.semesterDesc ? searchObject?.semesterDesc : semesterDesc;
        departmentName = searchObject?.departmentName ? searchObject?.departmentName : departmentName;
        packageName = searchObject?.packageName ? searchObject?.packageName : packageName
        academicYear = searchObject?.academicYear ? searchObject?.academicYear : academicYear



        let graduationType = graduationTypeDesc ? sequelize.where(sequelize.col("graduationTypeValue.applicationCodeDesc"), 'LIKE', `%${graduationTypeDesc}%`) : undefined
        let graduation = graduationDesc ? sequelize.where(sequelize.col("graduationValue.applicationCodeDesc"), 'LIKE', `%${graduationDesc}%`) : undefined
        let courseCode = courseName ? sequelize.where(sequelize.col("courseCodeValue.applicationCodeDesc"), 'LIKE', `%${courseName}%`) : undefined
        let year = yearDesc ? sequelize.where(sequelize.col("yearValue.applicationCodeDesc"), 'LIKE', `%${yearDesc}%`) : undefined
        let semester = semesterDesc ? sequelize.where(sequelize.col("semesterValue.applicationCodeDesc"), 'LIKE', `%${semesterDesc}%`) : undefined
        let departmentCode = departmentName ? sequelize.where(sequelize.col("departmentCodeValue.departmentName"), 'LIKE', `%${departmentName}%`) : undefined
        packageName = packageName ? sequelize.where(sequelize.col("lms_fee_package_header.packageName"), 'LIKE', `%${packageName}%`) : undefined
        academicYear = academicYear ? sequelize.where(sequelize.col("lms_fee_package_header.academicYear"), 'LIKE', `%${academicYear}%`) : undefined



        let list = await model.lms_fee_package_header.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    graduationType,
                    graduation,
                    courseCode,
                    year,
                    semester,
                    departmentCode,
                    packageName,
                    academicYear
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "graduationTypeValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "graduationValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "courseCodeValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "yearValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "semesterValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_department_master,
                    as: "departmentCodeValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "streamCodeValue",
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("graduationTypeValue.applicationCodeDesc"), "graduationTypeDesc"],
                    [sequelize.col("graduationValue.applicationCodeDesc"), "graduationDesc"],
                    [sequelize.col("courseCodeValue.applicationCodeDesc"), "courseName"],
                    [sequelize.col("yearValue.applicationCodeDesc"), "yearDesc"],
                    [sequelize.col("semesterValue.applicationCodeDesc"), "semesterDesc"],
                    [sequelize.col("departmentCodeValue.departmentName"), "departmentName"],
                    [sequelize.col("streamCodeValue.applicationCodeDesc"), "streamName"]
                ]
            },
            raw: true,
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

exports.feePackageListById = async (req, res, next) => {
    try {

        const { organizationId, groupId, institutionId, packageCode, id } = req.body

        let findHeader = await model.lms_fee_package_header.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { id }
                ]
            },
            raw: true
        })

        // console.log(findHeader.packageCode)
        let findDetail = await model.lms_fee_package_detail.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { packageCode: findHeader.packageCode },
                    { isActive: 1 }
                ],
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "feeTypeValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "feeGroupValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "feeClassValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_fee_master,
                    as: "feeCodeValue",
                    required: false,
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("feeTypeValue.applicationCodeDesc"), "feeTypeName"],
                    [sequelize.col("feeGroupValue.applicationCodeDesc"), "feeGroupName"],
                    [sequelize.col("feeClassValue.applicationCodeDesc"), "feeClassName"],
                    [sequelize.col("feeCodeValue.feeDisplayName"), "feeName"]
                ]
            },
            order: [
                ["id", "DESC"]
            ]
        })

        findHeader.packageDetails = findDetail


        return res.status(200).json({
            error: false,
            result: findHeader
        })

    } catch (error) {
        next(error)
    }
}


//unlink package for student

exports.unlinkFeestructureToStudent = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        const { organizationId, groupId, institutionId, packageCode, studentId, isActive, isDeleted } = req.body


        let findIfExist = await model.lms_fee_student_link_header.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { packageCode },
                    { studentId }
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
        }
        else {

            let update

            update = await model.lms_fee_student_link_header.update({
                isActive, isDeleted
            }, {
                where: {
                    [Op.and]: [
                        { organizationId },
                        { groupId },
                        { institutionId },
                        { packageCode },
                        { studentId }
                    ]
                },
                transaction
            })

            update = await model.lms_fee_student_link_detail.update({
                isActive, isDeleted
            }, {
                where: {
                    [Op.and]: [
                        { organizationId },
                        { groupId },
                        { institutionId },
                        { packageCode },
                        { studentId }
                    ]
                },
                transaction
            })

            update = await model.lms_fee_student_link_breakup.update({
                isActive, isDeleted
            }, {
                where: {
                    [Op.and]: [
                        { organizationId },
                        { groupId },
                        { institutionId },
                        { packageCode },
                        { studentId }
                    ]
                },
                transaction
            })

            let findPackageName = await model.lms_fee_package_header.findOne({
                where: {
                    packageCode
                },
                transaction,
                raw: true,
                attributes: [
                    "packageName"
                ]
            })

            let packageName = findPackageName?.packageName

            await transaction.commit()
            return res.status(200).json({
                error: false,
                message: `${packageName} Unlinked to Student Reg Id  ${studentId}`
            })

        }

    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}



//Student Fees structure linking


exports.linkFeestructure = async (req, res, next) => {
    let transaction = await sequelizeTransaction()
    try {

        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });

        let message = ""

        let validate = await studentFeeLink.validateAsync(req.body)


        if (!validate.id) {


            let findExist = await model.lms_fee_student_link_header.findOne({
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId },
                        { studentId: validate.studentId },
                        { isActive: 1 },
                        { isDeleted: 0 }
                    ]
                }
            })

            if (findExist) {
                return res.status(200).json({
                    error: true,
                    message: `Package already exist for Student Reg Id ${validate.studentId} `
                })
            }

            let generateLinkId = await model.lms_fee_student_link_header.unscoped().findOne({
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId }
                    ]
                },
                raw: true,
                order: [
                    ['linkId', 'DESC']
                ],
                attributes: ["linkId"],

            })

            let linkId = generateLinkId?.linkId ? generateLinkId?.linkId + 1 : 1


            let create = await model.lms_fee_student_link_header.create({
                ...validate, linkId, terminalId
            }, { transaction })

            for (let i = 0; i < validate.studentFeeDetails.length; i++) {

                let balanceAmount = parseFloat(validate.studentFeeDetails[i].payableAmount) - parseFloat(validate.studentFeeDetails[i].paidAmount)
                let create = await model.lms_fee_student_link_detail.create({
                    ...validate,
                    ...validate.studentFeeDetails[i],
                    linkId,
                    balanceAmount: balanceAmount,
                    terminalId
                }, { transaction })
            }

            for (j = 0; j < validate.breakUpDetails.length; j++) {
                let create = await model.lms_fee_student_link_breakup.create({
                    ...validate,
                    ...validate.breakUpDetails[j],
                    linkId,
                    terminalId
                }, { transaction })
            }
            message = "Fee linked to student successfully"
        } else {

            let create = await model.lms_fee_student_link.update({
                ...validate, terminalId
            }, {
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId },
                        { id: validate.id },
                        { studentId: validate.studentId }
                    ]
                },
                transaction
            })

            message = "updated successfully"

        }

        await transaction.commit()
        return res.status(200).json({
            error: false,
            message
        })
    } catch (error) {
        // console.log(error)
        await transaction.rollback()
        next(error)
    }
}


exports.feeLinkList = async (req, res, next) => {
    try {

        let { organizationId, groupId, institutionId, studentId, packageCode, feeCollectionPeriod, columns } = req.body


        let searchObject = {};
        columns?.forEach((columnItem) => {
            if (columnItem?.searchable && columnItem?.search?.value) {
                Object.assign(searchObject, { [columnItem?.data]: columnItem?.search?.value });
            }
        })

        studentId = searchObject?.studentId ? searchObject?.studentId : studentId;
        packageCode = searchObject?.packageCode ? searchObject?.packageCode : packageCode;
        feeCollectionPeriod = searchObject?.feeCollectionPeriod ? searchObject?.feeCollectionPeriod : feeCollectionPeriod;


        studentId = studentId ? sequelize.where(sequelize.col("lms_fee_student_link.studentId"), 'LIKE', `%${studentId}%`) : undefined
        packageCode = packageCode ? sequelize.where(sequelize.col("lms_fee_student_link.packageCode"), 'LIKE', `%${packageCode}%`) : undefined
        feeCollectionPeriod = feeCollectionPeriod ? sequelize.where(sequelize.col("periodDesc.applicationCodeDesc"), 'LIKE', `%${feeCollectionPeriod}%`) : undefined



        let list = await model.lms_fee_student_link.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId }
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "periodDesc",
                    required: false,
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("periodDesc.applicationCodeDesc"), "feePeriodVale"]
                ]
            },
            raw: true,

        })

        return res.status(200).json({
            error: false,
            result: list
        })


    } catch (error) {
        next(error)
    }
}


exports.feeLinkListbyId = async (req, res, next) => {
    try {

        const { organizationId, groupId, institutionId, id } = req.body

        let list = await model.lms_fee_student_link.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { id }
                ]
            }
        })

        return res.status(200).json({
            error: false,
            result: list
        })

    } catch (error) {
        next(error)
    }
}


exports.feeStructureDetails = async (req, res, next) => {
    try {

        const { organizationId, groupId, institutionId, studentId } = req.body

        let list = await model.lms_fee_student_link_header.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { studentId }
                ]
            },
            raw: true
        })

        let feeDetails = await model.lms_fee_student_link_detail.findAll({
            where: {
                studentId: list.studentId
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "feeTypeValue",
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "feeClassValue",
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "feeGroupValue",
                    attributes: []
                },
                {
                    model: model.lms_fee_master,
                    as: "feeCodeValue",
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("feeTypeValue.applicationCodeDesc"), "feeTypeName"],
                    [sequelize.col("feeClassValue.applicationCodeDesc"), "feeClassName"],
                    [sequelize.col("feeGroupValue.applicationCodeDesc"), "feeGroupName"]
                ]
            }
        })

        let breakUpDetail = await model.lms_fee_student_link_breakup.findAll({
            where: {
                studentId: list.studentId
            }
        })

        list.feeDetails = feeDetails
        list.breakUpDetail = breakUpDetail

        return res.status(200).json({
            error: false,
            result: list
        })

    } catch (error) {
        next(error)
    }
}


// async function paymentMode(validate, transaction) {

//     for (let j = 0; j < validate.transactionDetails.length; j++) {

//         let voucherData = {
//             voucherType: "R",
//             financialYear: validate.financialYear,
//             bookCode: "COL"


//         }

//         const voucherDetails = await GENERATE_VOUCHER_NUMBER(voucherData, transaction)


//         let create = await model.lms_fee_transaction_mode_details.create({
//             ...validate,
//             ...validate.transactionDetails[j],
//             receiptId: voucherDetails.transactionId,
//             receiptNumber: voucherDetails.voucherNumber,

//         }, { transaction })

//         let createReceipt = await model.lms_fee_collection_recepit.create({
//             ...validate,
//             ...validate.transactionDetails[j],
//             receiptId: voucherDetails[j].transactionId,
//             receiptNumber: voucherDetails[j].voucherNumber
//         }, { transaction })

//     }



// }


// FEE COLLECTION


exports.listOfFeeCollection = async (req, res, next) => {
    try {
        let { organizationId, institutionId, groupId } = req.body

        let pagesList = await model.lms_fee_collection_header.findAll(
            {
                where: {
                    [Op.and]: [
                        { organizationId },
                        { institutionId },
                        { groupId },
                        { isActive: 1 }

                    ]
                },
                include: [
                    {
                        model: model.lms_application_codes,
                        as: 'getPayment',
                        attributes: []
                    },
                    {
                        model: model.lms_fee_package_header,
                        as: 'getPackageName',
                        attributes: []
                    },
                    {
                        model: model.lms_emp_master,
                        as: 'getStudentName',
                        attributes: []
                    },
                ],
                attributes: {
                    include: [
                        [sequelize.col('getPayment.applicationCodeDesc'), 'paymentModeDesc'],
                        [sequelize.col('getPackageName.packageName'), 'packageName'],
                        [sequelize.col('getStudentName.displayName'), 'studentName'],

                    ],
                },
                order: [
                    ['id', 'DESC']
                ],
            })
        return res.status(200).json(
            {
                error: false,
                message: 'successfully found listOfFeeCollections',
                result: pagesList
            }
        )
    }
    catch (error) {
        next(error)
    }
}
exports.feeCollectio = async (req, res, next) => {

    let transaction = await sequelizeTransaction()
    try {

        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });

        let validate = await feeCollection.validateAsync(req.body)

        let data = {
            financialYear: validate.financialYear,
            transactionCode: "COLL",
            transactionCategory: "TUFS",
            transactionSeries: "TUFS",
            transcationMode: "CRED",
            formCode: validate.formCode,

        }

        let transactionDetails = await GENERATE_FEE_TRANSACTION_NUMBER(data, transaction)

        let create = await model.lms_fee_collection_header.create({
            ...validate,
            transactionNumber: transactionDetails.transactionNumber,
            transactionId: transactionDetails.transactionId,
            terminalId

        }, { transaction })

        let monthArray = []
        let feeArray = []
        let message1 = ""
        let message2 = ""

        for (let i = 0; i < validate.feeDetails.length; i++) {




            let findLatestId = await model.lms_fee_collection_detail.findOne({
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId },
                        { financialYear: validate.financialYear },
                        { transactionNumber: transactionDetails.transactionNumber },
                        { transactionId: transactionDetails.transactionId }
                    ]
                },
                order: [
                    ["id", "DESC"]
                ],
                attributes: ["serialNumber"],
                transaction
            })

            let latestId = findLatestId?.serialNumber ? findLatestId?.serialNumber + 1 : 1

            if (validate.feeDetails[i].month) {

                let findMonth = await model.lms_application_codes.findOne({
                    where: {
                        applicationCode: validate?.feeDetails[i]?.month
                    },
                    raw: true,
                    attributes: ["applicationCodeDesc"]
                })


                let findIfBillDone = await model.lms_fee_collection_detail.findOne({
                    where: {
                        [Op.and]: [
                            { organizationId: validate.organizationId },
                            { groupId: validate.groupId },
                            { institutionId: validate.institutionId },
                            { financialYear: validate.financialYear },
                            { studentCode: validate.studentCode },
                            { studentId: validate.studentId },
                            { packageCode: validate.packageCode },
                            { month: validate.feeDetails[i].month }
                        ]
                    },
                    transaction
                })


                let monthDesc = findMonth?.applicationCodeDesc
                monthArray.push(monthDesc)
                message1 = `${monthArray}`


                if (findIfBillDone) {
                    await transaction.rollback()
                    return res.status(200).json({
                        error: true,
                        message: `Bill has been done for the month ${monthDesc} of student reg Id ${validate.studentId}`
                    })
                }


            }
            if (validate.feeDetails[i].feeCode) {

                let findFee = await model.lms_fee_master.findOne({
                    where: {
                        feeCode: validate?.feeDetails[i]?.feeCode
                    },
                    raw: true,
                    attributes: ["feeName"]
                })

                let feeDesc = findFee?.feeName
                feeArray.push(feeDesc)
                message2 = `${feeArray}`

            }
            // else if (validate.feeDetails[i].month) {

            //     let findMonth = await model.lms_application_codes.findOne({
            //         where: {
            //             applicationCode: validate.feeDetails[i].month
            //         },
            //         raw: true,
            //         attributes: ["applicationCodeDesc"]
            //     })

            //     let monthDesc = findMonth.applicationCodeDesc
            //     monthArray.push(monthDesc)

            //     message = `${monthArray} Fee collected`
            // } else if (validate.feeDetails[i].feeCode) {
            //     let findFee = await model.lms_fee_master.findOne({
            //         where: {
            //             feeCode: validate.feeDetails[i].feeCode
            //         },
            //         raw: true,
            //         attributes: ["feeName"]
            //     })

            //     let feeDesc = findFee.feeName

            //     feeArray.push(feeDesc)
            //     message = `${feeDesc} Fee collected`

            // }


            if (validate.packageCode) {

                let total = parseFloat(validate.feeDetails[i].total) + parseFloat(validate.feeDetails[i].discountAmount)

                let data = {

                    organizationId: validate.organizationId,
                    groupId: validate.groupId,
                    institutionId: validate.institutionId,
                    studentId: validate.studentId,
                    studentCode: validate.studentCode,
                    total: total,
                    packageCode: validate.packageCode,
                    month: validate.feeDetails[i].month,
                    transactionNumber: transactionDetails.transactionNumber,
                    transactionId: transactionDetails.transactionId,
                    financialYear: validate.financialYear,
                    paymentStatus: validate.feeDetails[i].paymentStatus
                }

                let updateDetails = await adjustAmount({ data, transaction })

            }

            let createDetail = await model.lms_fee_collection_detail.create({
                ...validate,
                ...validate.feeDetails[i],
                serialNumber: latestId,
                transactionId: transactionDetails.transactionId,
                transactionNumber: transactionDetails.transactionNumber,
                terminalId
            }, { transaction })
        }

        for (let j = 0; j < validate.transactionDetails.length; j++) {

            let voucherData = {
                voucherType: "R",
                financialYear: validate.financialYear,
                bookCode: "COL"

            }

            const voucherDetails = await GENERATE_VOUCHER_NUMBER(voucherData, transaction)

            let create = await model.lms_fee_transaction_mode_details.create({
                ...validate,
                ...validate.transactionDetails[j],
                receiptId: voucherDetails.transactionId,
                receiptNumber: voucherDetails.voucherNumber,
                terminalId

            }, { transaction })

            let createReceipt = await model.lms_fee_collection_recepit.create({
                ...validate,
                ...validate.transactionDetails[j],
                receiptId: voucherDetails.transactionId,
                receiptNumber: voucherDetails.voucherNumber,
                refFinacialYear: validate.financialYear,
                refTransactionId: transactionDetails.transactionId,
                refTransactionNumber: transactionDetails.transactionNumber,
                terminalId
            }, { transaction })

        }


        await transaction.commit()
        return res.status(200).json({
            error: false,
            message: `${message1},${message2} fee collected`,
            result: create
        })


    } catch (error) {
        await transaction.rollback()
        // console.log(error)
        next(error)
    }
}


exports.studentDetails = async (req, res, next) => {
    try {

        const { organizationId, groupId, institutionId, studentId } = req.body



        let list = await model.lms_fee_student_link_header.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { studentId }
                ]
            },
            include: [
                {
                    model: model.lms_emp_master,
                    as: "studentDetails",
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("studentDetails.displayName"), "studentName"],
                    [sequelize.col("studentDetails.mobileNumber"), "mobileNumber"],
                    [sequelize.col("studentDetails.emailId"), "emailId"],
                ]
            },
            raw: true
        })


        if (!list) {
            return res.status(200).json({
                error: true,
                message: "Fee package details not linked to student"
            })
        }



        let feeDetails = await model.lms_fee_student_link_detail.findAll({
            where: {
                [Op.and]: [
                    { studentId: list.studentId },
                    { packageCode: list.packageCode }
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "feeTypeValue",
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "feeClassValue",
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "feeGroupValue",
                    attributes: []
                },
                {
                    model: model.lms_fee_master,
                    as: "feeCodeValue",
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("feeTypeValue.applicationCodeDesc"), "feeTypeName"],
                    [sequelize.col("feeClassValue.applicationCodeDesc"), "feeClassName"],
                    [sequelize.col("feeGroupValue.applicationCodeDesc"), "feeGroupName"],
                    [sequelize.col("feeCodeValue.feeDisplayName"), "feeDisplayName"]
                ]
            }



        })


        let breakUpDetail = await model.lms_fee_student_link_breakup.findAll({
            where: {
                [Op.and]: [
                    { studentId: list.studentId },
                    { packageCode: list.packageCode },
                    { paymentStatus: "PAYS0001" }
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "MonthDesc",
                    attributes: []
                },
                {
                    model: model.lms_fee_package_header,
                    as: "packageDetails",
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("MonthDesc.applicationCodeDesc"), "monthName"],
                    [sequelize.col("packageDetails.packageName"), "packageName"]
                ]
            },
            order: [
                ["monthOrder", "ASC"]
            ]
        })

        list.feeDetails = feeDetails
        list.breakUpDetail = breakUpDetail

        return res.status(200).json({
            error: false,
            result: list
        })

    } catch (error) {
        next(error)
    }
}


exports.findFeeService = async (req, res, next) => {
    try {

        let { organizationId, groupId, institutionId, feeDisplayName } = req.body

        feeDisplayName = feeDisplayName || "%%"

        let list = await model.lms_fee_master.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    {
                        feeDisplayName: {
                            [Op.like]: `%${feeDisplayName}%`
                        }
                    }
                ]
            }
        })

        return res.status(200).json({
            error: false,
            result: list
        })

    } catch (error) {
        next(error)
    }
}


exports.feeReceipt = async (req, res, next) => {
    try {

        const { organizationId, institutionId, groupId, transactionId, transactionNumber } = req.body

        let STATUS_SP = `lms_fee_collection_receipt ( '${organizationId}','${institutionId}','${groupId}','${transactionId}','${transactionNumber}' )`
        let callSP = await sequelize.query(`CALL ${STATUS_SP}`, {

            type: QueryTypes.SELECT
        })
        callSP = callSP[0] ? callSP[0] : []
        if (Object.values(callSP)?.length) {
            callSP = Object.values(callSP)
        }
        return res.status(200).json({ error: false, result: callSP })

    } catch (error) {
        next(error)
    }
}


// activate and inactivate fee package

exports.activeinactiveFeePackage = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        const { organizationId, groupId, institutionId, id, isActive, isDeleted, packageCode } = req.body

        let findFeepackage = await model.lms_fee_package_header.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { id },
                    { packageCode },
                ]
            },
            raw: true,
            transaction
        })

        if (!findFeepackage) {
            return res.status(200).json({
                error: false,
                message: "Fee Package Doesn't Exist",
            })
        } else {

            let updateFeePacakage = await model.lms_fee_package_header.update({
                isActive, isDeleted

            }, {
                where: {
                    [Op.and]: [
                        { id },
                        { packageCode },
                        { organizationId },
                        { groupId },
                        { institutionId },
                    ]
                },
                transaction
            })
            let updateFeePacakageDetail = await model.lms_fee_package_detail.update({
                isActive, isDeleted

            }, {
                where: {
                    [Op.and]: [
                        { packageCode },
                        { organizationId },
                        { groupId },
                        { institutionId },
                    ]
                },
                transaction
            })
            await transaction.commit();
            return res.status(200).json({
                error: false,
                message: 'Status Updated Successfully',
            })
        }
    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}

//check for student 

exports.checkIfStudentExist = async (req, res, next) => {
    try {

        const { studentId } = req.body

        let check = await model.lms_emp_master.findOne({
            where: {
                stdRegnId: studentId
            }
        })

        if (!check) {
            return res.status(200).json({
                error: true,
                message: "Not a registered student!"
            })
        } else {
            return res.status(200).json({
                error: false
            })

        }

    } catch (error) {
        next(error)
    }
}