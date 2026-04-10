"use strict";
const Joi = require("@hapi/joi");

let details = Joi.object({
    id: Joi.number().allow(),
    maritalStatus: Joi.string().allow(),
    relationshipCode: Joi.string().required(),
    relationName: Joi.string().trim().required(),
    dateOfBirth: Joi.string().trim().allow(),
    sex: Joi.string().required(),
    emailId:Joi.string().allow(),
    mobileNumber:Joi.string().allow(),
    pfPercentage: Joi.number().required(),
    status: Joi.number().allow()
})

let family = Joi.object({
    organizationId: Joi.number().required(),
    institutionId: Joi.number().required(),
    groupId: Joi.number().required(),
    employeeId: Joi.string().allow(""),
    spouseName: Joi.string().allow(),
    formCode: Joi.string().allow(""),
    children: Joi.array().items(details),
    // relationshipCode: Joi.string().trim().min(4).max(10).required(),
    // relationName: Joi.string().trim().min(4).required(),
    // dateOfBirth: Joi.string().trim().required(),
    // sex: Joi.number().required(),
    // maritalStatus: Joi.number().required(),
    // spouseName: Joi.string().min(4).required(),
    // pfPercentage: Joi.number().required(),
    userId: Joi.string().required(),
    terminalId: Joi.string().trim().allow(),
    formName: Joi.string().trim().allow()
})

module.exports = { family };