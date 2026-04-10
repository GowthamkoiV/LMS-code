"use strict";
const Joi = require("@hapi/joi")


let details=Joi.object({
    applicationCode: Joi.string().allow(),
    applicationCodeDesc: Joi.string().allow(),
    defaultStatus: Joi.number().allow(),
})

let systemCodes = Joi.object({
    id: Joi.number().allow(),
    organizationId: Joi.number().allow(),
    groupId: Joi.number().allow(),
    institutionId: Joi.number().allow(),
    codeId: Joi.string().allow(),
    codeType: Joi.string().allow(),
    codeTypeDesc: Joi.string().allow(),
    applicationCode: Joi.string().allow(),
    applicationCodeDesc: Joi.string().allow(),
    sequence: Joi.number().allow(),
    defaultStatus: Joi.number().allow(),
    userId: Joi.string().allow(),
    terminalId: Joi.string().allow(),
    formCode: Joi.string().allow(),
    isActive: Joi.number().allow(),
    isDeleted: Joi.number().allow(),
    children:Joi.array().items(details)
    
})

module.exports = {
    systemCodes
}