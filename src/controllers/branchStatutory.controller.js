"use strict";
const httpStatus = require('http-status');
const model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');

const { getRemoteAddres } = require('../services/utilsServices')
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service');
const { systemCodes } = require('../validation/systemCode.validation');
const sendErrorMessageAndLogIt = require('../services/errorMessageLogging.service');

module.exports.createLmsBranchStatutory = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    let terminalId;
    await getRemoteAddres(req).then(function (res) {
        terminalId = res
    });
    try {
        let { organizationId,
            groupId,
            institutionId,
            branchCode,
            statutoryCode,
            statutoryDesc,
            documentNumber,
            documentType,
            documentSize,
            documentName,
            docUpload,
            address,
            userId,
            formCode
        } = req.body


        let createData = await model.lms_branch_statutory_details.create({
            organizationId,
            groupId,
            institutionId,
            branchCode,
            statutoryCode,
            statutoryDesc,
            documentNumber,
            documentType,
            documentSize,
            documentName,
            document: docUpload,
            address,
            userId,
            terminalId,
            formCode,
            terminalId
        },
            {
                transaction
            }
        )
        await transaction.commit();
        return res.status(200).json({
            error: false,
            result: createData,
            message: "Created Successfully"
        });
    }
    catch (error) {
        transaction.rollback()
        next(error)
    }
}



exports.listOfBranchStatutory = async (req, res, next) => {
    try {
        let { organizationId, institutionId, groupId, branchCode, statutoryCode } = req.body

        branchCode = branchCode ? { branchCode } : undefined
        statutoryCode = statutoryCode ? { statutoryCode } : undefined
        let branchList = await model.lms_branch_statutory_details.findAll(
            {
                where: {
                    [Op.and]: [
                        { organizationId },
                        { institutionId },
                        { groupId },
                        { isActive: 1 },
                        statutoryCode,
                        branchCode

                    ]
                },
                include: [
                    {
                        model: model.lms_application_codes,
                        as: 'getDocument',
                        required: false,
                        attributes: []
                    },
                    {
                        model: model.lms_application_codes,
                        as: 'getStatutory',
                        required: false,
                        attributes: []
                    },
                    {
                        model: model.lms_branch_table,
                        as: "getBranchDetails",
                        where: {
                            [Op.and]: [
                                sequelize.where(
                                    sequelize.col("getBranchDetails.organizationId"),
                                    "=",
                                    sequelize.col("lms_branch_statutory_details.organizationId"),
                                ),
                                sequelize.where(
                                    sequelize.col("getBranchDetails.groupId"),
                                    "=",
                                    sequelize.col("lms_branch_statutory_details.groupId"),
                                ),
                                sequelize.where(
                                    sequelize.col("getBranchDetails.institutionId"),
                                    "=",
                                    sequelize.col("lms_branch_statutory_details.institutionId"),
                                ),
                            ]
                        },
                        attributes: []
                    }
                ],
                attributes: {
                    include: [
                        [sequelize.col('getDocument.applicationCodeDesc'), 'documentTypeDesc'],
                        [sequelize.col('getStatutory.applicationCodeDesc'), 'statutoryDesc'],
                        [sequelize.col("getBranchDetails.branchName"), "branchName"]
                    ]
                },
                order: [
                    ['id', 'DESC']
                ],
            })



        return res.status(200).json(
            {
                error: false,
                message: 'successfully found listOfBranchStatutory',
                result: branchList
            }
        )
    }
    catch (error) {
        next(error)
        // await sendErrorMessageAndLogIt(['find', 'failed', 'listOfBiomedicalRequest'], error, __filename, res, req)
    }
}
exports.getBranchStatutory = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        let { organizationId, institutionId, groupId, id } = req.body;

        const branch = await model.lms_branch_statutory_details.findOne({
            where: {
                [Op.and]: [
                    { id },
                    { organizationId },
                    { institutionId },
                    { groupId },
                    { isActive: 1 }
                ]
            },
            raw: true,
            transaction,
        })

        await transaction.commit();
        return res.status(200).json({
            error: false,
            message: "successfully fetching branch details ",
            type: "success",
            branch
        })
    } catch (error) {
        transaction.rollback()
        next(error)
        // await sendErrorMessageAndLogIt(['update', 'failed', 'menuDetails.'], error, __filename, res)
    }
}
exports.updateBranchStatutory = async (req, res, next) => {
    try {
        let {
            id,
            organizationId,
            groupId,
            institutionId,
            branchCode,
            statutoryCode,
            documentNumber,
            documentType,
            documentName,
            docUpload,
            userId,
            formCode } = req.body
        let update = await model.lms_branch_statutory_details.update({
            id,
            organizationId,
            groupId,
            institutionId,
            branchCode,
            statutoryCode,
            documentNumber,
            documentType,
            documentName,
            document: docUpload,
            userId,
            formCode
        }, {
            where: {
                id
            }
        })
        return res.status(200).json({
            error: false,
            message: "updated branch statutory",
            result: update,

        })
    }
    catch (error) {
        next(error)
    }
}