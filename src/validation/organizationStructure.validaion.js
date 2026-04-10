"use strict";
const Joi = require("@hapi/joi")

let organizationStructure = Joi.object({
    id: Joi.number().allow(),
    organizationId: Joi.number().allow(),
    groupId: Joi.number().allow(),
    institutionCode: Joi.string().allow("", null),
    institutionName: Joi.string().allow(""),
    institutionShortName: Joi.string().allow(""),
    institutionHead: Joi.string().allow("", null),
    groupName: Joi.string().allow(""),
    organisationName: Joi.string().allow(""),
    optionalDiscription: Joi.string().allow("", null),
    address: Joi.string().allow("", null),
    taluk: Joi.string().allow("", null),
    pinCode: Joi.number().required(),
    state: Joi.string().allow("", null),
    country: Joi.string().allow("", null),
    postOffice: Joi.string().allow("", null),
    district: Joi.string().allow("", null),
    landline: Joi.number().allow(0),
    mobile: Joi.number().allow(0),
    email: Joi.string().allow("", null),
    webSite: Joi.string().allow("", null),
    logo_base64: Joi.string().allow(""),
    userId: Joi.string().required(),
    formCode: Joi.string().required(),
})


let childrens=Joi.object({

    fromYear:Joi.number().allow(),
    toYear:Joi.number().allow(),
    fromMonth:Joi.number().allow(),
    toMonth:Joi.number().allow(),
})

let academicMaster=Joi.object({
    id: Joi.number().allow(),
    organizationId: Joi.number().allow(),
    groupId: Joi.number().allow(),
    institutionId:Joi.number().allow(),
    userId:Joi.string().allow(""),
    formCode:Joi.string().allow(""),
    children:Joi.array().items(childrens)
})
let academicMasterUpdate=Joi.object({
    id: Joi.number().allow(),
    organizationId: Joi.number().allow(),
    groupId: Joi.number().allow(),
    institutionId:Joi.number().allow(),
    fromYear:Joi.number().allow(),
    toYear:Joi.number().allow(),
    fromMonth:Joi.number().allow(),
    toMonth:Joi.number().allow(),
    userId:Joi.string().allow(""),
    formCode:Joi.string().allow("")
})

module.exports = {
    organizationStructure,academicMaster,academicMasterUpdate
}