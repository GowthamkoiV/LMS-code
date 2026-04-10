"use strict";
const httpStatus = require('http-status');
const model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');
const { manageFormCode, update } = require('../validation/menuManagement.validation');
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service');
const { systemCodes } = require('../validation/systemCode.validation');
const { getRemoteAddres } = require('../services/utilsServices')
const sendErrorMessageAndLogIt  = require('../services/errorMessageLogging.service');
const zeros = require("../services/noOfZero")

exports.createLmsMenu = async (req, res, next) => {
    const transaction = await sequelizeTransaction();
    try {
        let terminalId;
        await getRemoteAddres(req).then(function (res) {
            terminalId = res
        });
        const validate = await manageFormCode.validateAsync(req.body);
      
        validate.organizationId = validate.organizationId;
        validate.groupId = validate.groupId;
        validate.institutionId = validate.institutionId;
        validate.terminalId = terminalId;
        validate.menuName = validate.menuName;
        validate.subMenuName = validate.subMenu ? validate.subMenu : null;
        validate.tailMenuName = validate.tailMenu ? validate.tailMenu : null;
        if (validate.menuName) {
            const existingMenu = await model.lms_menu.findOne({
                where: {
                    [Op.and]: [
                        { menuName: validate.menuName },
                        { organizationId: validate.organizationId },
                        { institutionId: validate.institutionId },
                        { groupId: validate.groupId },
                        { isActive: 1 },
                    ]
                },
                transaction
            })
            if (!existingMenu) {
                const createMenu = await model.lms_menu.create(
                    {
                        link: validate.pageLink, organizationId: validate.organizationId, groupId: validate.groupId, institutionId: validate.institutionId,
                        menuName: validate.menuName,isTailMenu:validate.isTailMenu,isSubMenu:validate.isSubMenu, icon: validate.icon, pageName: validate.pageName, title: validate.pageTitle, userId: validate.userId, formCode: validate.formCode
                        , terminalId: validate.terminalId
                    },
                    {
                        transaction,
                        raw: true
                    },
                )
                validate.menuId = createMenu.id;
            }
            
            else {
                validate.menuId = existingMenu.id;
            }
        }
                if (validate.subMenuName) {
            const existingSubMenu = await model.lms_submenu.findOne({
                where: {
                    [Op.and]: [
                        { menuId: validate.menuId },
                        { subMenuName: validate.subMenuName },
                        { organizationId: validate.organizationId },
                        { institutionId: validate.institutionId },
                        { groupId: validate.groupId },
                        { isActive: 1 },
                    ]
                },
                transaction
            })
            if (!existingSubMenu) {
                const createSubMenu = await model.lms_submenu.create(
                    validate,
                    {
                        transaction,
                        raw: true
                    },
                )
                validate.subMenuId = createSubMenu.id;
            }
            else {
                validate.subMenuId = existingSubMenu.id;
            }
        }
        if (validate.tailMenuName) {
            const existingTailMenu = await model.lms_tailmenu.findOne({
                where: {
                    [Op.and]: [
                        { menuId: validate.menuId },
                        { subMenuId: validate.subMenuId },
                        { tailMenuName: validate.tailMenuName },
                        { organizationId: validate.organizationId },
                        { institutionId: validate.institutionId },
                        { groupId: validate.groupId },
                        { isActive: 1 },
                    ]
                },
                transaction
            })
            if (!existingTailMenu) {
                const createTailMenu = await model.lms_tailmenu.create(
                    validate,
                    {
                        transaction,
                        raw: true
                    },
                )
                validate.tailMenuId = createTailMenu.id;
            } else {
                validate.tailMenuId = existingTailMenu.id;
            }
        }
        const count = await model.lms_pages.findOne({
            order: [
                ['id', 'DESC']
            ],
            transaction,
            raw: true,
            attributes: ['formCode']
        });
        let formCode;
        if (!count) {
            const num = 1;
            const noOfZero = zeros(num, 4);
            formCode = `PG${noOfZero}${num}`;
        } else {
            let num = count.formCode.substr(2);
            num = parseInt(num) + 1;
            const noOfZero = zeros(num, 4);
            formCode = `PG${noOfZero}${num}`;
        }
        await model.lms_pages.create({
            organizationId: validate.organizationId, groupId: validate.groupId, institutionId: validate.institutionId,
            menuId: validate.menuId, subMenuId: validate.subMenuId, tailMenuId: validate.tailMenuId, pageName: validate.pageName, icon: validate.icon,
            pageLink: validate.pageLink, formCode, terminalId: validate.terminalId, title: validate.pageTitle,userId:validate.userId
        }, {
            transaction
        })
        await transaction.commit();
        return res.status(200).json({
            error: false,
            message: "SuccessFully Created"
        })
    } catch (error) {
       // next(error)
        await transaction.rollback()
        return res.status(200).json({error: true, message: error.toString()})
    }
}



exports.listOfMenu = async (req, res, next) => {
    try {
        let { organizationId, institutionId, groupId,menuName,pageName,tailMenuName,subMenuName,title,columns  } = req.body

        // let searchObject = {};
        // columns?.forEach((columnItem) => {
        //     if (columnItem?.searchable && columnItem?.search?.value) {
        //         Object.assign(searchObject, { [columnItem?.data]: columnItem?.search?.value });
        //     }
        // })



        // menuName = searchObject?.menuName ? searchObject?.menuName : menuName;
        // pageName = searchObject?.pageName ? searchObject?.pageName : pageName;
        // title = searchObject?.title ? searchObject?.title : title;

        // tailMenuName = searchObject?.tailMenuName ? searchObject?.tailMenuName : tailMenuName;
        // subMenuName = searchObject?.subMenuName ? searchObject?.subMenuName : subMenuName;



        
        // let isSubMenu = subMenuName ? sequelize.where(sequelize.col('getSubMenuName.subMenuName'), 'LIKE', `%${subMenuName}%`) : undefined;
        // menuName = menuName ? sequelize.where(sequelize.col('lms_menu.menuName'), 'LIKE', `%${menuName}%`) : undefined;
        // pageName = pageName ? sequelize.where(sequelize.col('lms_menu.pageName'), 'LIKE', `%${pageName}%`) : undefined;
        // title = title ? sequelize.where(sequelize.col('lms_menu.title'), 'LIKE', `%${title}%`) : undefined;
        // let isTailMenu = tailMenuName ? sequelize.where(sequelize.col('getTailMenuName.tailMenuName'), 'LIKE', `%${tailMenuName}%`) : undefined;

       let menuList = await model.lms_pages.findAll(
            {
                where:{
                    [Op.and]: [
                                {organizationId},
                                {institutionId},
                                {groupId},
                                {isActive:1},
                                // menuName,
                                // pageName,
                                // isSubMenu,
                                // title,
                                // isTailMenu
                       
                    ]
                },
                include:[
                    {
                        model:model.lms_submenu,
                        as:"getSubMenuName",
                        attributes:[],
                        required: false,
                    },
                    {
                        model: model.lms_tailmenu,
                        as : 'getTailMenuName',
                        attributes:[],
                        required: false,
                    },
                    {
                        model: model.lms_menu,
                        as : 'getMenuName',
                        attributes:[],
                        required: false,
                    },
                ],
                attributes:{
                    include:[
                        [sequelize.col("getSubMenuName.subMenuName"),"subMenuName"],
                        [sequelize.col("getTailMenuName.tailMenuName"),"tailMenuName"],
                        [sequelize.col("getMenuName.menuName"),"mainMenuName"],
                    ]
                }, 
               
                order: [
                    ['id', 'DESC']
                ],
        })
        return res.status(200).json(
            {
                error: false,
                message: 'successfully found listOfMenu',
                result: menuList
            }
        )
    }
    catch (error) {
        next(error)
    }
}
exports.listOfTailMenu = async (req, res, next) => {
    try {
        let { organizationId, institutionId, groupId,id } = req.body

       let tailMenuList = await model.lms_tailmenu.findOne(
            {
                where:{
                    [Op.and]: [
                                {organizationId},
                                {institutionId},
                                {groupId},
                                {isActive:1},
                               { menuId:id}
                       
                    ]
                },
               
                order: [
                    ['id', 'DESC']
                ],
        })
        return res.status(200).json(
            {
                error: false,
                message: 'successfully found listOfTailMenu',
                result: [tailMenuList]
            }
        )
    }
    catch (error) {
        next(error)
    }
}
exports.listOfSubMenu = async (req, res, next) => {
    try {
        let { organizationId, institutionId, groupId,id } = req.body

       let subMenuList = await model.lms_submenu.findAll(
            {
                
                where:{
                    [Op.and]: [
                                {organizationId},
                                {institutionId},
                                {groupId},
                                {isActive:1},
                               { MenuId:id}
                       
                    ]
                },
               
                order: [
                    ['id', 'DESC']
                ],
        })
        return res.status(200).json(
            {
                error: false,
                message: 'successfully found listOfSubMenu',
                result: subMenuList
            }
        )
    }
    catch (error) {
        next(error)
    }
}

exports.getMenu = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        let { organizationId, institutionId, groupId, id } = req.body;
        
        const menu = await model.lms_menu.findOne({
            where: {
                [Op.and]: [
                    { id},
                    { organizationId },
                    { institutionId },
                    { groupId },
                    { isActive: 1 }
                ]
            },
            include:[
                {
                    model:model.lms_submenu,
                    as:"getSubMenuName",
                    attributes:[],
                    required: false,
                },
                {
                    model: model.lms_tailmenu,
                    as : 'getTailMenuName',
                    attributes:[],
                    required: false,
                },
            ],
            attributes:{
                include:[
                    [sequelize.col("getSubMenuName.subMenuName"),"subMenuName"],
                    [sequelize.col("getTailMenuName.tailMenuName"),"tailMenuName"],
                ]
            }, 
            raw: true,
            transaction,
        })
        
        await transaction.commit();
        return res.status(200).json({
            error: false,
            message: "successfully fetching Menu details ",
            type: "success",
            menu
        })
    } catch (error) {
        transaction.rollback()
        next(error)
    }
}
exports.listUserPages1 = async (req, res, next) => {
    try {
        let { userType, organizationId, institutionId, groupId, userId } = req.body;
        const checkUser = await model.lms_user.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { loginId: userId ?? null },
                    { userType: userType },
                    { isActive: 1 },
                    { isDeleted: 0 }
                ]
            },
            attributes: ['id', 'isSuperAdmin', 'institutionId', 'userId',
                'organizationId', 'groupId', 'terminalId', "userType",
            ]
        })
        if (checkUser && checkUser.dataValues.isSuperAdmin == 1) {
            const menuList = await model.lms_menu.findAll({
                where: {
                    [Op.and]: [
                        { organizationId },
                        { institutionId },
                        { groupId },
                        { isActive: 1 },
                        { isDeleted: 0 }
                    ]
                },
                attributes: ['id', 'menuName', 'menuOrder', "icon", 'link', 'formCode',
                    'institutionId', 'userId', 'organizationId', 'groupId',
                    'terminalId'],
                order: [
                    ['menuOrder', 'ASC']
                ]
            })
            for (const menuItem of menuList) {
                const subMenuList = await model.lms_submenu.findAll({
                    where: {
                        [Op.and]: [
                            { menuId: menuItem.dataValues.id },
                            { organizationId },
                            { institutionId },
                            { groupId },
                            { isActive: 1 },
                            { isDeleted: 0 }
                        ]
                    },
                    attributes: ['id', 'subMenuName', 'icon', 'link', 'formCode',
                        'institutionId', 'userId', 'organizationId', 'groupId',
                        'terminalId'],
                    order: [
                        ['subMenuOrder', 'ASC']
                    ]
                })
                if (subMenuList.length == 0) {
                    const pages = await model.lms_pages.findAll({
                        where: {
                            [Op.and]: [
                                { menuId: menuItem.dataValues.id },
                                { isActive: 1 }, { isDeleted: 0 }
                            ]
                        },
                        attributes: ['id', 'pageName', 'formCode', 'menuId', "icon",
                            'pageLink', 'pageOrder', 'formCode',
                            'institutionId', 'userId', 'organizationId', 'groupId',
                            'add', 'delete', 'view', 'edit',
                            'terminalId'],
                        order: [
                            ['pageOrder', 'ASC']
                        ]
                    })
                    menuItem.dataValues.PageList = pages;
                } else {
                    for (let j = 0; j < subMenuList.length; j++) {
                        const tailMenuList = await model.lms_tailmenu.findAll({
                            where: {
                                [Op.and]: [
                                    { menuId: menuItem.dataValues.id },
                                    { subMenuId: subMenuList[j].dataValues.id },
                                    { organizationId }, { institutionId }, { groupId },
                                    { isActive: 1 }, { isDeleted: 0 }
                                ]
                            },
                            attributes: ['id', 'tailMenuName', "icon", 'link', 'formCode',
                                'institutionId', 'userId', 'organizationId', 'groupId',
                                'terminalId'],
                            order: [
                                ['tailMenuOrder', 'ASC']
                            ]
                        })
                        if (tailMenuList.length == 0) {
                            const pages = await model.lms_pages.findAll({
                                where: {
                                    [Op.and]: [
                                        { menuId: menuItem.dataValues.id },
                                        { subMenuId: subMenuList[j].dataValues.id },
                                        { isActive: 1 }, { isDeleted: 0 }
                                    ]
                                },
                                attributes: ['id', 'pageName', 'formCode', "icon", 'pageLink', 'pageOrder', 'formCode',
                                    'institutionId', 'userId', 'organizationId', 'groupId',
                                    'terminalId'],
                                order: [
                                    ['pageOrder', 'ASC']
                                ]
                            })
                            subMenuList[j].dataValues.PageList = pages;
                            menuItem.dataValues.subMenu = subMenuList;
                        } else {
                            for (let k = 0; k < tailMenuList.length; k++) {
                                const pages = await model.lms_pages.findAll({
                                    where: {
                                        [Op.and]: [
                                            { menuId: menuItem.dataValues.id },
                                            { subMenuId: subMenuList[j].dataValues.id },
                                            { tailMenuId: tailMenuList[k].dataValues.id },
                                            { isActive: 1 }, { isDeleted: 0 }
                                        ]
                                    },
                                    attributes: ['id', 'pageName', 'formCode', "icon", 'pageLink', 'pageOrder', 'formCode',
                                        'institutionId', 'userId', 'organizationId', 'groupId',
                                        'terminalId'],
                                    order: [
                                        ['pageOrder', 'ASC']
                                    ]
                                })
                                tailMenuList[k].dataValues.PageList = pages;
                                subMenuList[j].dataValues.tailMenu = tailMenuList;
                                menuItem.dataValues.subMenu = subMenuList;
                            }
                        }
                    }
                }

            }
            return res.status(200).json({
                error: false,
                result: menuList,
            })
        }
        else {


            let pageData = await model.lms_page_permission.findAll({
                where: {
                    [Op.and]: [
                        { userType },
                        { organizationId },
                        { institutionId },
                        { groupId },
                        { isActive: 1 },
                        { isDeleted: 0 }
                    ]
                },
             //   group:["menuId"],
                include: [
                    {
                        model: model.lms_menu,
                        as: 'menuDetails',
                        attributes: []
                    },
                    {
                        model: model.lms_page_permission_details,
                        as: 'pageDetail',
                        where:{
                            isActive:1
                        },
                        include: [
                            {
                                model: model.lms_pages,
                                as: 'getPages'
                            }
                        ]
                    }
                ],

                attributes: [
                    [sequelize.col('menuDetails.id'), 'menuId'],
                    [sequelize.col('menuDetails.institutionId'), 'institutionId'],
                    [sequelize.col('menuDetails.organizationId'), 'organizationId'],
                    [sequelize.col('menuDetails.groupId'), 'groupId'],
                    [sequelize.col('menuDetails.formCode'), 'formCode'],
                    [sequelize.col('menuDetails.menuName'), 'menuName2'],
                    [sequelize.col('menuDetails.icon'), 'icon'],
                    [sequelize.col('menuDetails.menuOrder'), 'menuOrder'],
                    [sequelize.col('menuDetails.terminalId'), 'terminalId'],
                    [sequelize.col('menuDetails.userId'), 'userId'],
                    'userType', 'menu', 'subMenu', 'tailMenu','id']
            });
            pageData = JSON.parse(JSON.stringify(pageData))

            //console.log(pageData)
            for (let i = 0; i < pageData?.length; i++) {
                pageData[i].menuName = pageData[i].menuName2;
                for (let j = 0; j < pageData?.[i]?.pageDetail?.length; j++) {

                  ///  console.log(pageData[i].pageDetail)
                    if (!pageData?.[i]?.PageList) {

                       // console.log("are you")
                        pageData[i].PageList = []

                        //console.log(pageData[i].PageList)

                    }

                   // console.log(pageData[i].pageDetail)
                    pageData?.[i]?.PageList?.push({ ...pageData?.[i]?.pageDetail?.[j] })

                    // console.log(pageData[i].PageList)
                   // delete pageData[i].pageDetail[j]
                }
               delete pageData?.[i]?.pageDetail
            }

            
            return res.status(200).json({
                error: false,
                result: pageData
            })
        }
    }
    catch (error) {
        next(error)
        // await sendErrorMessageAndLogIt(['find', 'failed', 'users.'], error, __filename, res, req)
    }
}


  exports.updateMenu = async (req, res, next) => {
            try {
                let {
                    id,
                    organizationId,
                    groupId,
                    institutionId,
                    pageLink,
                    pageName,
                    pageTitle,
                    userId,
                    formCode } = req.body
                let update = await model.lms_menu.update({
                    id,
                    organizationId,
                    groupId,
                    institutionId,
                    link:pageLink,
                    pageName,
                    title:pageTitle,
                    userId,
                    formCode
                }, {
                    where: {
                        id
                    }
                })
                return res.status(200).json({
                    error: false,
                    message: "update menu Successfully",
                    result: update,
        
                })
            }
            catch (error) {
                next(error)
            }
        }



exports.menuList=async(req,res,next)=>{
    try {

        const{organizationId,groupId,institutionId}=req.body

        let list=await model.lms_menu.findAll({
            where:{
                [Op.and]:[
                    {organizationId},
                    {groupId},
                    {institutionId}
                ]
            }
        })

        return res.status(200).json({
            error:false,
            result:list
        })
        
    } catch (error) {
        next(Error)
    }
}        
