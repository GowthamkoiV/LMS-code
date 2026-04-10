"use strict";
const httpStatus = require('http-status');
const model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service');
const { systemCodes } = require('../validation/systemCode.validation');
const sendErrorMessageAndLogIt  = require('../services/errorMessageLogging.service');
const { getRemoteAddres } = require('../services/utilsServices')
const { PagePermission, UpdatePagePermission, pagePermission } = require("../validation/pagepermission.validation");
const { list } = require('pdfkit');

exports.CreatePagePermission = async (req, res, next) => {
    const transaction = await sequelizeTransaction();

    try {
        const validate = await PagePermission.validateAsync(req.body);
        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });

        const latestPagePermission = await model.lms_page_permission.findOne({
            order: [['id', 'DESC']], 
            limit: 1,
            attributes: ['id']
        });

        const nextPermissionId = latestPagePermission ? latestPagePermission.id + 1 : 1;

            const createdPagePermission = await model.lms_page_permission.create({
                menu: validate.menu,
                // subMenu: validate.subMenu,
                organizationId: validate.organizationId,
                groupId: validate.groupId,
                institutionId: validate.institutionId,
                userType:validate.userType,
                formCode: validate.formCode,
                permissionId:nextPermissionId,
                terminalId: terminalId,
                userId: validate.userId,
              //  tailMenu: validate.tailMenu,
            }, {
                transaction
            })

            const permissionDetails = []
            for (let i = 0; i < validate.pages.length; i++) {
                permissionDetails[i] = await model.lms_page_permission_details.create({
                    PermissionId: nextPermissionId,
                    pageId: validate.pages[i].pageId,
                    add: validate.pages[i].add,
                    edit: validate.pages[i].edit,
                    view: validate.pages[i].view,
                    delete: validate.pages[i].delete,
                    print: validate.pages[i].print,
                    authorized: validate.pages[i].authorized,
                    isActive: validate.pages[i].isActive,
                    // roleId: createdPagePermission.dataValues.role,
                    menuId: validate.menu,
                    subMenuId: validate.pages[i].subMenu,
                    tailMenuId: validate.pages[i].tailMenu,
                    organizationId: validate.organizationId,
                    userType:validate.userType,
                    groupId: validate.groupId,
                    institutionId: validate.institutionId,
                    formCode: validate.formCode,
                    terminalId: terminalId,
                    userId: validate.userId,
                }, {
                    transaction
                })
            }

            
            createdPagePermission.dataValues.children = permissionDetails;
        
        await transaction.commit();
        return res.status(200).json({
            error: false,
            message: 'Page Permission Created Successfully',
            // result: createdPagePermission 
        })
    } catch (error) {

        await transaction.rollback();
        next(error)
    
        // return res.status(200).json({error: true, message: error.toString()})
    }
}


exports.listMenu = async (req, res, next) => {
    try {
        const List = await model.lms_menu.findAll({
            order: [['menuName', 'ASC']]
        })

        for (const Item of List) {
            const subMenu = await model.lms_submenu.findAll({
                where: { menuId: Item.dataValues.id },
                order: [['subMenuName', 'ASC']]
            })
            Item.dataValues.Submenu = subMenu.length == 0 ? [] : subMenu;

        }

        res.status(httpStatus.OK).json({ error: false, type: 'success', result: List }).end();
    } catch (error) {
        //   next(error)
        return res.status(200).json({error: true, message: error.toString()})
    }
}

exports.listOfLmsPagePermission = async (req, res, next) => {
    try {
        let { userType, menuId, organizationId, institutionId, groupId } = req.body;
    
        let subMenuId;
        let tailMenuId;
        let permissionIds = [];

        if (menuId && !subMenuId || subMenuId == 0 && !tailMenuId || tailMenuId == 0) {


            let findPermissionHeader=await model.lms_page_permission.findOne({
                where:{
                    [Op.and]:[
                        {userType},
                        {menu:menuId}
                    ]
                },
                raw:true
            })

       
            if(!findPermissionHeader){
                findPermissionHeader={
                    id: 0,
                    organizationId: 0,
                    groupId: 0,
                    institutionId: 0,
                    userType: '',
                    roleTypeId: null,
                    role: null,
                    menu: 1,
                    subMenu: 0,
                    authorized: null,
                    tailMenu: 0,
                    permissionId: 0,
                    formCode: 'PG0001',
                    terminalId: '',
                    isActive: 1,
                    isDeleted: 0,
                    userId: ''
                  }
                }

         

            const List = await model.lms_pages.findAll({
                where: { menuId }
            })


           // console.log(List)

            // let pageData = await model.hmspagepermission.findOne({
            //     where: {
            //         [Op.and]: [
            //             { menu: menuId },
            //             { role: roleId }, { roleTypeId }, { userTypeId },
            //             { organizationId }, { businessId }, { groupId },
            //             { isActive: 1 }, { isDeleted: 0 }
            //         ]
            //     }
            // });

            for (const Item of List) {
                delete Item.dataValues.isActive;
                const details = await model.lms_page_permission_details.unscoped().findOne({
                    where: {
                        [Op.and]: [
                            // { PermissionId: pageData.dataValues.id },
                            { pageId: Item.dataValues.id },
                            { menuId },
                          { userType },
                            { organizationId }, { institutionId }, { groupId },
                            // { isActive: 1 },
                            // { isDeleted: 0 }
                        ]
                    },
                    
                });
                // const lmsPagePermissionDetails = await model.lms_page_permission.findAll({
                //     where: {
                //        menu: menuId,
                       
                //     },
                //     attributes: ["id","menu"]
                // });

                Item.dataValues.listId = (details) ? details.dataValues.id : 0;
                Item.dataValues.add = (details) ? details.dataValues.add : 0;
                Item.dataValues.edit = (details) ? details.dataValues.edit : 0;
                Item.dataValues.view = (details) ? details.dataValues.view : 0;
                Item.dataValues.delete = (details) ? details.dataValues.delete : 0;
                Item.dataValues.print = (details) ? details.dataValues.print : 0;
                Item.dataValues.isActive = (details) ? details.dataValues.isActive : 0;
                Item.dataValues.authorized = (details) ? details.dataValues.authorized : 0;
               // Item.dataValues.PermissionId = (details) ? details.dataValues.PermissionId : 0;
                // /Item.dataValues.lmsPagePermissionDetails = lmsPagePermissionDetails;
            }


            findPermissionHeader.List=List
            return res.status(httpStatus.OK).json({ error: false, type: 'success', result: findPermissionHeader }).end();
        } else if (menuId && subMenuId && !tailMenuId || tailMenuId == 0) {
            const List = await model.lms_pages.findAll({
                where: {
                    [Op.and]: [{ menuId }]
                }
            })


            for (const Item of List) {
                delete Item.dataValues.isActive;
                const details = await model.lms_page_permission_details.findOne({
                    where: {
                        [Op.and]: [
                            { menuId },{userType},
                            { pageId: Item.dataValues.id },
                            { organizationId }, { institutionId }, { groupId },
                            { isDeleted: 0 },{isActive:1}
                        ]
                    }
                });
                // const lmsPagePermissionDetails = await model.lms_page_permission.findAll({
                //     where: {
                //        menu: menuId,
                       
                //     },
                //     attributes: ["id","menu"]
                // });
                Item.dataValues.listId = (details) ? details.dataValues.id : 0;
                Item.dataValues.add = (details) ? details.dataValues.add : 0;
                Item.dataValues.edit = (details) ? details.dataValues.edit : 0;
                Item.dataValues.view = (details) ? details.dataValues.view : 0;
                Item.dataValues.delete = (details) ? details.dataValues.delete : 0;
                Item.dataValues.print = (details) ? details.dataValues.print : 0;
                Item.dataValues.isActive = (details) ? details.dataValues.isActive : 0;
                Item.dataValues.authorized = (details) ? details.dataValues.authorized : 0;
                Item.dataValues.PermissionId = (details) ? details.dataValues.PermissionId : 0;
                // Item.dataValues.lmsPagePermissionDetails = lmsPagePermissionDetails;
            }
            return res.status(httpStatus.OK).json({ error: false, type: 'success', result: List }).end();
        } else {

            const List = await model.lms_pages.findAll({
                where: {
                    [Op.and]: [{ menuId }]
                }
            })

            for (const Item of List) {
                delete Item.dataValues.isActive;
                const details = await model.lms_page_permission_details.findOne({
                    where: {
                        [Op.and]: [
                            { menuId },
                            { pageId: Item.dataValues.id },
                            { organizationId }, { institutionId }, { groupId },
                            { isActive: 1 },
                            { isDeleted: 0 }
                        ]
                    }
                });
                // const lmsPagePermissionDetails = await model.lms_page_permission.findAll({
                //     where: {
                //        menu: menuId,
                       
                //     },
                //     attributes: ["id","menu"]
                // });
                Item.dataValues.listId = (details) ? details.dataValues.id : 0;
                Item.dataValues.add = (details) ? details.dataValues.add : 0;
                Item.dataValues.edit = (details) ? details.dataValues.edit : 0;
                Item.dataValues.view = (details) ? details.dataValues.view : 0;
                Item.dataValues.delete = (details) ? details.dataValues.delete : 0;
                Item.dataValues.print = (details) ? details.dataValues.print : 0;
                Item.dataValues.isActive = (details) ? details.dataValues.isActive : 0;
                Item.dataValues.authorized = (details) ? details.dataValues.authorized : 0;
                Item.dataValues.PermissionId = (details) ? details.dataValues.PermissionId : 0;
                // Item.dataValues.lmsPagePermissionDetails = lmsPagePermissionDetails;
                // if (details) {
                //     permissionIds.push(details.dataValues.PermissionId);
                // }
            }
            return res.status(httpStatus.OK).json({ error: false, type: 'success', result: List }).end();
        }

    } catch (error) {
         next(error)

       // return res.status(200).json({error: true, message: error.toString()})

    }
}
exports.getPagePermission = async (req, res, next) => {
    try {
        const { menu, subMenu, tailMenu, } = req.body;

        if (!subMenu && !tailMenu) {
            const dept = await model.lms_page_permission_details.findAll({
                where: {
                    [Op.and]: [{ menuId: menu }, { isDeleted: 0 }]
                }
            });
            return res.status(200).json({
                status: "201",
                data: dept
            });
        } else if (!tailMenu) {
            const dept = await model.lms_page_permission_details.findAll({
                where: {
                    [Op.and]: [{ menuId: menu }, { subMenu }, { isDeleted: 0 }]
                }
            });
            return res.status(200).json({
                status: "201",
                data: dept
            });
        } else {
            const dept = await model.lms_page_permission_details.findAll({
                where: {
                    [Op.and]: [ { menuId: menu }, { subMenu }, { tailMenu }, { isDeleted: 0 }]
                }
            });
            return res.status(200).json({
                status: "201",
                data: dept
            });
        }

    } catch (error) {
        // next(error)
        await sendErrorMessageAndLogIt(['find', 'failed', 'permission.'], error, __filename, res)

    }
}                                                                                           
exports.updatePagePermission = async (req, res, next) => {
    const transaction = await sequelizeTransaction();
    try {
        const validate = await UpdatePagePermission.validateAsync(req.body);
        let PermissionId = [];
        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res;
        });



        for(let i=0;i<validate.pages.length;i++){
           
            if(validate.pages[i].listId==0){

                let create=await model.lms_page_permission_details.create({
                    PermissionId: validate.PermissionId,
                    pageId: validate.pages[i].pageId,
                    add: validate.pages[i].add,
                    edit: validate.pages[i].edit,
                    view: validate.pages[i].view,
                    delete: validate.pages[i].delete,
                    print: validate.pages[i].print,
                    subMenuId: validate.pages[i].subMenu,
                    tailMenuId: validate.pages[i].tailMenu,
                    authorized: validate.pages[i].authorized,
                    permissionId:validate.permissionId,
                    isActive:validate.pages[i].isActive,
                  //  terminalId: terminalId,
                    menuId: validate.menu,
                    // subMenuId: validate.subMenu,
                    // tailMenuId: validate.tailMenu,
                    organizationId: validate.organizationId,
                    userType: validate.userType,
                    groupId: validate.groupId,
                    institutionId: validate.institutionId,
                    formCode: validate.formCode,
                    terminalId: terminalId,
                    userId: validate.userId,
                })

            }else{

                let update=await model.lms_page_permission_details.update({
                  
                    pageId: validate.pages[i].pageId,
                    add: validate.pages[i].add,
                    edit: validate.pages[i].edit,
                    view: validate.pages[i].view,
                    delete: validate.pages[i].delete,
                    print: validate.pages[i].print,
                    subMenuId: validate.pages[i].subMenu,
                    tailMenuId: validate.pages[i].tailMenu,
                    authorized: validate.pages[i].authorized,
                    isActive:validate.pages[i].isActive,
                  //  permissionId:validate.permissionId,
                },{
                    where:{
                        [Op.and]:[
                            {organizationId:validate.organizationId},
                            {groupId:validate.groupId},
                            {institutionId:validate.institutionId},
                            {PermissionId:validate.PermissionId},
                            {id:validate.pages[i].listId},
                            {menuId:validate.menu}
                        ]
                    }
                })

            }

            
        }

        await transaction.commit();

        return res.status(200).json({
            error: false,
            result: "succesfully updated",
        });
    } catch (error) {
   
        await transaction.rollback();
        next(error);
    }
};
// exports.listOfLmsPagePermission = async (req, res, next) => {
//     try {
//         let { userType, menuId, organizationId, institutionId, groupId } = req.body;

//        let List = await model.lms_page_permission_details.findAll(
//             {
//                 where:{
//                     [Op.and]: [
//                                 {organizationId},
//                                 {institutionId},
//                                 {groupId},
//                                 {isActive:1},
//                                 {userType},
//                                 {menuId}

                       
//                     ]
//                 },
//                 order: [
//                     ['id', 'DESC']
//                 ],
//         })
//         return res.status(200).json(
//             {
//                 error: false,
//                 message: 'successfully found listOf pagePermissions',
//                 result: List
//             }
//         )
//     }
//     catch (error) {
//         next(error)
//     }
// }

