"use strict"

const Joi = require("@hapi/joi");

let array = Joi.object({
    pageId: Joi.number().allow(0),
    add: Joi.number().allow(0),
    edit: Joi.number().allow(0),
    view: Joi.number().allow(0),
    delete: Joi.number().allow(0),
    print: Joi.number().allow(0),
    authorized: Joi.number().allow(0),
    isActive: Joi.number().allow(0),
    tailMenu: Joi.number().allow(),
    subMenu: Joi.number().required(),

})

let PagePermission = Joi.object({
    organizationId: Joi.number().required(),
    groupId: Joi.number().required(),
    institutionId: Joi.number().required(),
    role: Joi.string().allow(),
    roleTypeId: Joi.any().allow("",0,null),
    userType: Joi.string().allow(),
    menu: Joi.number().allow(),
    userId: Joi.string().required(),
    formCode: Joi.string().required(),
    terminalId: Joi.string().trim().required(),
    pages: Joi.array().items(array)
})

// Page permisiion Update
let array1 = Joi.object({
    // id: Joi.number().allow(0),
    pageId: Joi.number().allow(0),
    add: Joi.number().allow(0),
    edit: Joi.number().allow(0),
    view: Joi.number().allow(0),
    delete: Joi.number().allow(0),
    authorized: Joi.number().allow(0),
    tailMenu: Joi.number().allow(0),
    subMenu: Joi.number().allow(0),
    PermissionId: Joi.number().allow(0),
    delete: Joi.number().allow(0),  print: Joi.number().allow(0),
    listId: Joi.number().allow(0),
    isActive: Joi.number().allow(0),
})


let UpdatePagePermission = Joi.object({
    pages: Joi.array().items(array1),
    organizationId: Joi.number().required(),
    groupId: Joi.number().required(),
    institutionId: Joi.number().required(),
    PermissionId: Joi.number().allow(0),
    // formName: Joi.string().trim().required(),
    userId: Joi.string().required(),
    // menuId: Joi.number().required(),
    tailMenu: Joi.number().allow(),

    formCode: Joi.string().required(),
    terminalId: Joi.string().trim().required(),
    userType: Joi.string().allow(0),
    roleTypeId: Joi.number().allow(0),
    authorized: Joi.number().allow(0),
    role: Joi.number().allow(0),
    menu: Joi.number().allow(),
    subMenu: Joi.number().allow(0),
    tailMenu: Joi.number().allow(0),
    menuId: Joi.number().allow(),
    subMenuId: Joi.number().allow(0),
    tailMenuId: Joi.number().allow(0),
})

let permissionDetail = Joi.object({
    listId: Joi.number().allow(),
    pageId: Joi.number().allow(0),
    add: Joi.number().allow(0),
    edit: Joi.number().allow(0),
    view: Joi.number().allow(0),
    delete: Joi.number().allow(0),
    print: Joi.number().allow(0),
    isActive: Joi.number().allow(0),
    authorized:Joi.number().allow(0)
})

let pagePermission = Joi.object({
    organizationId: Joi.number().required(),
    groupId: Joi.number().required(),
    institutionId: Joi.number().required(),
    userTypeId: Joi.number().required(),
    roleTypeId: Joi.number().required(),
    role: Joi.number().required(),
    menu: Joi.number().allow(),
    subMenu: Joi.number().allow(),
    tailMain: Joi.number().allow(),
    formName: Joi.string().trim().required(),
    userId: Joi.string().required(),
    terminalId: Joi.string().trim().required(),
    permissionDetails: Joi.array().items(permissionDetail)
})

module.exports = { PagePermission, UpdatePagePermission, pagePermission };