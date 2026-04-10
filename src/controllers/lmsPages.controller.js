"use strict";
const httpStatus = require('http-status');
const model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service');
const { systemCodes } = require('../validation/systemCode.validation');
const sendErrorMessageAndLogIt  = require('../services/errorMessageLogging.service');

module.exports.createLmsPages = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
   
    try{
        let { organizationId,
            groupId,
            institutionId,
            menuId,
            subMenuId,
            tailMenuId,
            pageCode,
            pageName,
            title,
            pageLink,
            pageOrder,
            icon,
            add,
            edit,
            view,
            print,
            userId,
            terminalId,
            formCode
         } = req.body
    
      
     let  createData = await model.lms_pages.create({
         organizationId,
         groupId,
         institutionId,
         menuId,
         subMenuId,
         tailMenuId,
         pageCode,
         pageName,
         title,
         pageLink,
         pageOrder,
         icon,
         add,
         edit,
         view,
         print,
         userId,
         terminalId,
         formCode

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
        // await sendErrorMessageAndLogIt(['create', 'failed', 'createData'], error, __filename, res)
    } 
}



exports.listOfLmsPages = async (req, res, next) => {
    try {
        let  { organizationId, institutionId, groupId ,menuId,subMenuId } = req.body

        menuId = menuId ? {menuId} : undefined
        subMenuId = subMenuId ? {subMenuId} : undefined
       let pagesList = await model.lms_pages.findAll(
            {
                where:{
                    [Op.and]: [
                                {organizationId},
                                {institutionId},
                                {groupId},
                                {isActive:1},
                                subMenuId,
                                menuId
                       
                    ]
                },
               
                order: [
                    ['id', 'DESC']
                ],
        })
        return res.status(200).json(
            {
                error: false,
                message: 'successfully found listOfPages',
                result: pagesList
            }
        )
    }
    catch (error) {
        next(error)
        // await sendErrorMessageAndLogIt(['find', 'failed', 'listOfBiomedicalRequest'], error, __filename, res, req)
    }
}
exports.getPages = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        let { organizationId, institutionId, groupId, id } = req.body;
        
        const menu = await model.lms_pages.findOne({
            where: {
                [Op.and]: [
                    { id},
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
            message: "successfully fetching page details ",
            type: "success",
            menu
        })
    } catch (error) {
        transaction.rollback()
        next(error)
        // await sendErrorMessageAndLogIt(['update', 'failed', 'pages.'], error, __filename, res)
    }
}
  exports.updatePages = async (req, res, next) => {
            try {
                let {
                    id,
                    organizationId,
                    groupId,
                    institutionId,
                    menuId,
                    subMenuId,
                    tailMenuId,
                    pageCode,
                    pageName,
                    title,
                    pageLink,
                    pageOrder,
                    icon,
                    add,
                    edit,
                    view,
                    print,
                    userId,
                    terminalId,
                    formCode} = req.body
                let update = await model.lms_pages.update({
                    id,
                    organizationId,
                    groupId,
                    institutionId,
                    menuId,
                    subMenuId,
                    tailMenuId,
                    pageCode,
                    pageName,
                    title,
                    pageLink,
                    pageOrder,
                    icon,
                    add,
                    edit,
                    view,
                    print,
                    userId,
                    terminalId,
                    formCode
                }, {
                    where: {
                        id
                    }
                })
                return res.status(200).json({
                    error: false,
                    message: "updated pages",
                    result: update,
        
                })
            }
            catch (error) {
                next(error)
            }
        }