"use strict";
const httpStatus = require('http-status');
const model = require('../models/index');
const Sequelize = require("sequelize");
const { getRemoteAddres } = require('../services/utilsServices');
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service');
const { systemCodes } = require('../validation/systemCode.validation');
const sendErrorMessageAndLogIt  = require('../services/errorMessageLogging.service');
module.exports.createLmsBranchTable = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    let terminalId;
    await getRemoteAddres(req).then(function (res) {
        terminalId = res
    });
    try{
        let { organizationId,
            groupId,
            institutionId,
            branchCode,
            branchName,
            branchShortName,
            branchHead,
            address,
            taluk,
            state,
            country,
            branchPostOffice,
            district,
            pinCode,
            landline,
            mobile,
            email,
            logo_base64,
            userId,
            formCode
         } = req.body
    
      
     let createData = await model.lms_branch_table.create({
        organizationId,
        groupId,
        institutionId,
        branchCode,
            branchName,
            branchShortName,
            branchHead,
            address,
            taluk,
            state,
            country,
            postOffice :branchPostOffice,
            district,
            pinCode,
            landline,
            mobile,
            email,
            logo_base64,
            userId,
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
              result:createData,
             message: "Created Successfully"
        });
    }
      catch (error) {
        transaction.rollback()
        next(error)
    } 
}



exports.listOfBranchTable = async (req, res, next) => {
    try {
        let { organizationId, institutionId, groupId,branchId ,branchName } = req.body

        branchId = branchId ? {branchId} : undefined
        branchName = branchName ? {branchName} :undefined
       let branchList = await model.lms_branch_table.findAll(
            {
                where:{
                    [Op.and]: [
                                {organizationId},
                                {institutionId},
                                {groupId},
                                {isActive:1},
                                branchId,
                                branchName

                       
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
                        [sequelize.col('getThaluk.applicationCodeDesc'), 'thalukName'],
                        [sequelize.col('getDistrict.applicationCodeDesc'), 'districtName'],
                        [sequelize.col('getState.applicationCodeDesc'), 'stateName'],
                        [sequelize.col('getCountry.applicationCodeDesc'), 'countryName']
                        ]
                    },
                order: [
                    ['id', 'DESC']
                ],
        })
        return res.status(200).json(
            {
                error: false,
                message: 'successfully found listOfBranchTable',
                result: branchList
            }
        )
    }
    catch (error) {
        transaction.rollback()
        next(error)
    }
}
exports.getBranchTable = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        let { organizationId, institutionId, groupId, id } = req.body;
        
        const branch = await model.lms_branch_table.findOne({
            where: {
                [Op.and]: [
                    { id},
                    { organizationId },
                    { institutionId },
                    { groupId },
                    { isActive: 1 }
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
                    [sequelize.col('getThaluk.applicationCodeDesc'), 'thalukName'],
                    [sequelize.col('getDistrict.applicationCodeDesc'), 'districtName'],
                    [sequelize.col('getState.applicationCodeDesc'), 'stateName'],
                    [sequelize.col('getCountry.applicationCodeDesc'), 'countryName']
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
    }
}
  exports.updateBranchTable = async (req, res, next) => {
            try {
                let {
                    id,
                    organizationId,
                    groupId,
                    institutionId,
                    branchId,
                    branchName,
                    branchShortName,
                    branchHead,
                    address,
                    taluk,
                    state,
                    country,
                    branchPostOffice,
                    district,
                    pinCode,
                    landline,
                    mobile,
                    email,
                    logo_base64,
                    userId,
                    formCode } = req.body
                let update = await model.lms_branch_table.update({
                    id,
                    organizationId,
                    groupId,
                    institutionId,
                    branchId,
                    branchName,
                    branchShortName,
                    branchHead,
                    address,
                    taluk,
                    state,
                    country,
                    postOffice : branchPostOffice,
                    district,
                    pinCode,
                    landline,
                    mobile,
                    email,
                    logo_base64,
                    userId,
                    formCode
                }, {
                    where: {
                        id
                    }
                })
                return res.status(200).json({
                    error: false,
                    message: "updated branch table",
                    result: update,
        
                })
            }
            catch (error) {
                next(error)
            }
        }