"use strict";
const httpStatus = require('http-status');
const model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service');
const { systemCodes } = require('../validation/systemCode.validation');
const sendErrorMessageAndLogIt = require('../services/errorMessageLogging.service');
const { getRemoteAddres } = require('../services/utilsServices')



exports.systemCodeCreate = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        const validate = await systemCodes.validateAsync(req.body);
        const codeType = validate.codeTypeDesc.toLowerCase();
        validate.codeType = codeType.trim();
        validate.codeType = validate.codeType.replace(/ /g, "_");


        let terminalId
        await getRemoteAddres(req).then(res => {
            terminalId = res
        })


        if (validate.defaultStatus == 1) {
            const defalust = await model.lms_application_codes.findOne({
                where: {
                    [Op.and]: [
                        { codeType: validate.codeType },
                        { defaultStatus: 1 }
                    ]
                }
            });
            if (defalust) {
                await transaction.commit()
                return res.status(200).json({ error: true, message: "Already default value is defined...!" });
            }
        };

        let createSystemCode


        for (let i = 0; i < validate.children.length; i++) {

            const applicationCodes = await model.lms_application_codes.findOne({
                where: {
                    [Op.and]: [
                        { codeType: validate.codeType },
                        { applicationCode: validate.children[i].applicationCode },
                        { organizationId: validate.organizationId },
                        { institutionId: validate.institutionId },
                        { groupId: validate.groupId }
                    ]
                }
            });


            if (applicationCodes) {

                await transaction.commit()
                return res.status(200).json({ error: true, message: "Application Code is already exist" });
            }



            createSystemCode = await model.lms_application_codes.create({
                organizationId: validate.organizationId,
                groupId: validate.groupId,
                institutionId: validate.institutionId,
                codeId: validate.codeId,
                codeType: validate.codeType,
                codeTypeDesc: validate.codeTypeDesc,
                applicationCode: validate.children[i].applicationCode,
                applicationCodeDesc: validate.children[i].applicationCodeDesc,
                defaultStatus: validate.children[i].defaultStatus,
                sequence: i + 1,
                userId: validate.userId,
                terminalId: terminalId,
                formCode: validate.formCode,
            }, transaction)


        }

        await transaction.commit()
        return res.status(200).json({
            error: false,
            message: "successfully created Application code",
            result: createSystemCode
        })
    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}

exports.systemCodeList = async (req, res, next) => {
    try {
        let { organizationId, institutionId, groupId, page, codeType, codeTypeDesc, codeId, columns } = req.body
        let limit
        let offset

        if (page) {
            limit = 10;
            offset = 0 + (page - 1) * limit;
        }

        let searchObject = {};
        columns?.forEach((columnItem) => {
            if (columnItem?.searchable && columnItem?.search?.value) {
                Object.assign(searchObject, { [columnItem?.data]: columnItem?.search?.value });
            }
        })

        codeId = searchObject?.codeId ? searchObject?.codeId : codeId;
        codeType = searchObject?.codeType ? searchObject?.codeType : codeType;
        codeTypeDesc = searchObject?.codeTypeDesc ? searchObject?.codeTypeDesc : codeTypeDesc;

        codeId = codeId ? sequelize.where(sequelize.col('lms_application_codes.codeId'), 'LIKE', `%${codeId}%`) : undefined;
        codeType = codeType ? sequelize.where(sequelize.col('lms_application_codes.codeType'), '=', `${codeType}`) : undefined;
        codeTypeDesc = codeTypeDesc ? sequelize.where(sequelize.col('lms_application_codes.codeTypeDesc'), 'LIKE', `%${codeTypeDesc}%`) : undefined;
       
        let listOfSystemCode = await model.lms_application_codes.findAll({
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
            group: ["codeId"],
            order: [['id', 'DESC']],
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


exports.listBycodeId = async (req, res, next) => {
    try {

        const { organizationId, groupId, institutionId, codeId } = req.body
        console.log( "listBycodeId" + codeId )
        let listOfSystemCode = await model.lms_application_codes.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { codeId },
                    { isActive: 1 },
                    { isDeleted: 0 }
                ]
            },
            order: [
                ["sequence", "ASC"]
            ]
        })
        //console.log(listOfSystemCode)
        return res.status(200).json({
            error: false,
            result: listOfSystemCode
        })

    } catch (error) {
        next(error)
    }
}

exports.listBysystemCode = async (req, res, next) => {
    try {

        const { organizationId, groupId, institutionId, codeId } = req.body

        let listOfSystemCode = await model.lms_application_codes.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { codeId }
                ]
            },
            order: [
                ["sequence", "ASC"]
            ]
        })

        return res.status(200).json({
            error: false,
            result: listOfSystemCode
        })

    } catch (error) {
        next(error)
    }
}



exports.systemCodeDetail = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        let { organizationId, institutionId, groupId, id } = req.body
        let detailOfSystemCode = await model.lms_application_codes.findOne({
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

//SystemCode updation
exports.systemCodeUpdate = async (req, res, next) => {
    const transaction = await sequelize.transaction();

    try {
        const validate = await systemCodes.validateAsync(req.body);

        let terminalId
        await getRemoteAddres(req).then(res => {
            terminalId = res
        })

        let existingSystemCode = null;

        if (req.body.id) {
            existingSystemCode = await model.lms_application_codes.findOne({
                where: {
                    id: req.body.id
                }
            });
        }

        if (!existingSystemCode) {
            existingSystemCode = await model.lms_application_codes.create({
                organizationId: validate.organizationId,
                groupId: validate.groupId,
                institutionId: validate.institutionId,
                codeId: validate.codeId,
                codeType: validate.codeType,
                codeTypeDesc: validate.codeTypeDesc,
                applicationCode: validate.applicationCode,
                applicationCodeDesc: validate.applicationCodeDesc,
                defaultStatus: validate.defaultStatus,
                sequence: 1,
                userId: validate.userId,
                terminalId:terminalId,
                formCode: validate.formCode,
            }, { transaction });
        } else {
            if (validate.defaultStatus == 1) {
                const defaultSystemCode = await model.lms_application_codes.findOne({
                    where: {
                        codeType: validate.codeType,
                        defaultStatus: 1
                    }
                });

                if (defaultSystemCode && defaultSystemCode.id !== req.body.id) {
                    await transaction.rollback();
                    return res.status(200).json({ error: true, message: "Default value is already defined for this code type" });
                }
            }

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
        }

        await transaction.commit();

        return res.status(200).json({
            error: false,
            message: "Successfully updated system code",
            result: existingSystemCode
        });
    } catch (error) {
        await transaction.rollback();
        next(error);
        // return res.status(500).json({ error: true, message: "An error occurred while updating the system code" });
    }
}




exports.systemCodeDelete = async (req, res, next) => {
    const transaction = await sequelizeTransaction();
    try {
        let { isActive, id, organizationId, institutionId, groupId ,isDeleted} = req.body;

        const updateDetails = await model.lms_application_codes.update({
            isActive, isDeleted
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
            message: "Status Changed Successfully",
            result: updateDetails
        });

    } catch (error) {
        await transaction.rollback();
        next(error)
    }
}

exports.checkingApplicationCode = async (req, res, next) => {
    try {
        let { applicationCode, codeId, organizationId, institutionId, groupId } = req.body;

        if (!codeId) {
            return res.send(
                {
                    error: true,
                    status: 200,
                    message: ' Code Id is required to perform search.'
                }
            )
        }
        const detail = await model.lms_application_codes.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId },
                    { codeId },
                ]
            }
        });

        return detail ? res.status(200).json({ error: true, message: "Code Id is already exist" }) : res.status(200).json({ error: false, message: "Application will not available" });
    } catch (error) {
        next(error)
    }
}


exports.existingApplicationCode=async(req,res,next)=>{
    try {

        const{applicationCode,organizationId,groupId,institutionId}=req.body

        let checkIf=await model.lms_application_codes.findOne({
            where:{
                [Op.and]:[
                    {organizationId},
                    {groupId},
                    {institutionId},
                    {applicationCode}
                ]
            },
            raw:true
        })

        if(checkIf){
            return res.status(200).json({
                error:true,
                message:`${applicationCode} already exist , please provide another application code`
            })
        }else{
            return res.status(200).json({
                error:false,
            })
        }
        
    } catch (error) {
        next(error)
    }
}

