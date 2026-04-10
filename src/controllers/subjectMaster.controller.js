"use strict";
const httpStatus = require('http-status');
const model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service');
const { systemCodes } = require('../validation/systemCode.validation');
const { getRemoteAddres } = require('../services/utilsServices')
const sendErrorMessageAndLogIt = require('../services/errorMessageLogging.service');

module.exports.createLmsSubjectMaster = async (req, res, next) => {
    const transaction = await sequelizeTransaction()

    try {
        let terminalId;
        await getRemoteAddres(req).then(function (res) {
            terminalId = res
        });
        let {
            organizationId,
            groupId,
            institutionId,
            subjectCode,
            subjectName,
            userId,
            formCode,
        } = req.body


        let createData = await model.lms_subject_master.create({
            organizationId,
            groupId,
            institutionId,
            subjectCode,
            subjectName,
            userId,
            terminalId,
            formCode,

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



exports.listOfLmsSubjectMaster = async (req, res, next) => {
    try {
        let { organizationId, institutionId, groupId,subjectCode,subjectName } = req.body

        subjectCode = subjectCode ? {subjectCode} : undefined
        subjectName = subjectName ? {subjectName} : undefined
        let subjectMasterList = await model.lms_subject_master.findAll(
            {
                where: {
                    [Op.and]: [
                        { organizationId },
                        { institutionId },
                        { groupId },
                        { isActive: 1 },
                        subjectName,
                        subjectCode

                    ]
                },

                order: [
                    ['id', 'DESC']
                ],
            })
        return res.status(200).json(
            {
                error: false,
                message: 'successfully found listOf SubjectMaster',
                result: subjectMasterList
            }
        )
    }
    catch (error) {
        next(error)
    }
}
exports.getSubjectMaster = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        let { organizationId, institutionId, groupId, id } = req.body;

        const subjectMaster = await model.lms_subject_master.findOne({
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
            message: "successfully fetching subject Master details ",
            type: "success",
            subjectMaster
        })
    } catch (error) {
        transaction.rollback()
        next(error)
    }
}
exports.updateSubjectMaster = async (req, res, next) => {
    try {
        let terminalId;
        await getRemoteAddres(req).then(function (res) {
            terminalId = res
        });

        let {
            id,
            organizationId,
            groupId,
            institutionId,
            subjectCode,
            subjectName,
            userId,
            formCode, } = req.body
        let update = await model.lms_subject_master.update({
            id,
            organizationId,
            groupId,
            institutionId,
            subjectCode,
            subjectName,
            userId,
            terminalId,
            formCode,
        }, {
            where: {
                id
            }
        })
        return res.status(200).json({
            error: false,
            message: "updated subject master",
            result: update,

        })
    }
    catch (error) {
        next(error)
    }
}