"use strict";
const httpStatus = require('http-status');
const model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service');
const { systemCodes } = require('../validation/systemCode.validation');
const sendErrorMessageAndLogIt = require('../services/errorMessageLogging.service');


exports.locationMasterCreate = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        const validate = await systemCodes.validateAsync(req.body);
        const codeType = validate.codeTypeDesc.toLowerCase();
        validate.codeType = codeType.trim();
        validate.codeType = validate.codeType.replace(/ /g, "_");


        const applicationCodes = await model.lms_location_master.findOne({
            where: {
                [Op.and]: [
                    { codeType: validate.codeType },
                    { applicationCodeDesc: validate.applicationCodeDesc },
                    { organizationId: validate.organizationId },
                    { institutionId: validate.institutionId },
                    { groupId: validate.groupId }
                ]
            }
        });


        if (applicationCodes) return res.status(200).json({ error: true, message: "Application Code is already exist" });

        if (validate.defaultStatus == 1) {
            const defalust = await model.lms_location_master.findOne({
                where: {
                    [Op.and]: [
                        { codeType: validate.codeType },
                        { defaultStatus: 1 }
                    ]
                }
            });
            if (defalust) return res.status(200).json({ error: true, message: "Already default value is defined...!" });
        };

        let createSystemCode = await model.lms_location_master.create({
            organizationId: validate.organizationId,
            groupId: validate.groupId,
            institutionId: validate.institutionId,
            codeId: validate.codeId,
            codeType: validate.codeType,
            codeTypeDesc: validate.codeTypeDesc,
            applicationCode: validate.codeId + "0001",
            applicationCodeDesc: validate.applicationCodeDesc,
            defaultStatus: validate.defaultStatus,
            sequence: validate.sequence,
            userId: validate.userId,
            terminalId: validate.terminalId,
            formCode: validate.formCode,
        }, transaction)
        await transaction.commit()
        res.status(200).json({
            error: false,
            message: "Location added successfully",
            result: createSystemCode
        })
    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}

exports.locationMasterList = async (req, res, next) => {
    try {
        let { organizationId, institutionId, groupId, page, codeType, codeTypeDesc, codeId } = req.body
        let limit
        let offset
        if (page) {
            limit = 10;
            offset = 0 + (page - 1) * limit;
        }
        codeId = codeId ? { codeId: { [Op.like]: codeId } } : undefined
        codeType = codeType ? { codeType: { [Op.like]: codeType } } : undefined
        codeTypeDesc = codeTypeDesc ? { codeTypeDesc: { [Op.like]: codeTypeDesc } } : undefined
        let listOfSystemCode = await model.lms_location_master.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    codeType,
                    codeTypeDesc,
                    codeId
                ]
            },
            limit,
            offset
        })
        return res.status(200).json({
            error: false,
            message: "list of systemcode",
            result: listOfSystemCode
        })
    } catch (error) {
        next(error)
    }
}



exports.locationDetailsById = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        let { organizationId, institutionId, groupId, id } = req.body
        let detailOfSystemCode = await model.lms_location_master.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { id }
                ]
            },
            transaction
        })
        return res.status(200).json({
            error: false,
            message: "detail of systemcode",
            result: detailOfSystemCode
        })
    } catch (error) {
        next(error)
    }
}

exports.PinCodeDetailsById = async (req, res, next) => {
    try {

        let { organizationId, institutionId, groupId, pinCode } = req.body
        let detailOfSystem = await model.lms_postoffice_details.findAll({
            where: {
                [Op.and]: [
                    { pinCode }
                ]
            },
            include: [
                {
                    model: model.lms_location_master,
                    as: 'getState',
                    required: false,
                    attributes:[]
                },
                {
                    model: model.lms_location_master,
                    as: 'getDistrict',
                    attributes:[],
                    required: false,
                },
                {
                    model: model.lms_location_master,
                    as: 'getThaluk',
                    attributes:[],
                    required: false,
                },
                {
                    model: model.lms_location_master,
                    as: 'getCountry',
                    attributes:[],
                    required: false,
                }
                ],
                attributes:{
                    include:[
                    [sequelize.col('getThaluk.applicationCodeDesc'), 'thaluk'],
                    [sequelize.col('getDistrict.applicationCodeDesc'), 'district'],
                    [sequelize.col('getState.applicationCodeDesc'), 'state'],
                    [sequelize.col('getCountry.applicationCodeDesc'), 'country']
                    ]
                }
        })
        return res.status(200).json({
            error: false,
            message: "detail of PostOffice Details",
            result: detailOfSystem
        })
    } catch (error) {
        next(error)
    }
}
//SystemCode updation
exports.locationMasterUpdate = async (req, res, next) => {
    const transaction = await sequelize.transaction();

    try {
        const validate = await systemCodes.validateAsync(req.body);

        // Find the existing system code 
        const existingSystemCode = await model.lms_location_master.findOne({
            where: {
                id: req.body.id
            }
        });

        if (!existingSystemCode) {
            return res.status(200).json({ error: true, message: "System Code details not found" });
        }

        if (validate.defaultStatus == 1) {
            const defaultSystemCode = await model.lms_location_master.findOne({
                where: {
                    codeType: validate.codeType,
                    defaultStatus: 1
                }
            });

            if (defaultSystemCode && defaultSystemCode.id !== req.body.id) {
                return res.status(200).json({ error: true, message: "Default value is already defined for this code type" });
            }
        }

        if (existingSystemCode.id === req.body.id) {
            await existingSystemCode.update({
                organizationId: validate.organizationId,
                groupId: validate.groupId,
                institutionId: validate.institutionId,
                codeId: validate.codeId,
                codeType: validate.codeType,
                codeTypeDesc: validate.codeTypeDesc,
                applicationCode: validate.applicationCode,
                applicationCodeDesc: validate.applicationCodeDesc,
                defaultStatus: validate.defaultStatus,
                sequence: validate.sequence,
                userId: validate.userId,
                terminalId: validate.terminalId,
                formCode: validate.formCode,
                isActive: validate.isActive,
                isDeleted: validate.isDeleted
            }, { transaction });
        } else {
            return res.status(200).json({ error: true, message: "Cannot create a new entry with an existing ID" });
        }

        await transaction.commit();

        return res.status(200).json({
            error: false,
            message: "Successfully updated system code",
            result: existingSystemCode
        });
    } catch (error) {
        await transaction.rollback();
        next(error)
        // return res.status(500).json({ error: true, message: "An error occurred while updating the system code" });
    }
}



exports.inActiveLocation = async (req, res, next) => {
    const transaction = await sequelizeTransaction();
    try {
        let { isActive, id, organizationId, institutionId, groupId } = req.body;

        const updateDetails = await model.lms_location_master.update({
            isActive: 0, isDeleted: 1
        }, {
            where: {
                [Op.and]: [
                    { id },
                    { organizationId },
                    { institutionId },
                    { groupId }
                ]
            },
            transaction
        });
        await transaction.commit();
        return res.status(200).json({
            error: false,
            message: "Successfully changing the status",
            result: updateDetails
        });

    } catch (error) {
        await transaction.rollback();
        next(error)
    }
}


