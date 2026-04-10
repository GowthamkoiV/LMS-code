"use strict";
const Joi = require("@hapi/joi");

let details = Joi.object({
    id: Joi.number().allow(),
    educationLevel: Joi.string().trim().required(),
    discipline: Joi.string().trim().required(),
    institution: Joi.string().trim().required(),
    university: Joi.string().trim().required(),
    percentage: Joi.number().required(),
    KMC: Joi.string().allow("",0),
    grade: Joi.string().trim().allow(""),
    certificateId: Joi.string().trim().required(),
    yearOfPassing: Joi.number().required(),
    educationStatus: Joi.number().allow()
})

let education = Joi.object({    
    organizationId: Joi.number().required(),
    institutionId: Joi.number().required(),
    groupId: Joi.number().required(),
    employeeId: Joi.string().required(),
    children: Joi.array().items(details),
    // educationLevel: Joi.string().trim().min(9).max(12).required(),
    // discipline: Joi.string().trim().required(),
    // institution: Joi.string().trim().required(),
    // university: Joi.string().trim().min(18).max(30).required(),
    // percentage: Joi.string().trim().min(2).max(3).required(),
    // grade: Joi.string().trim().min(9).max(12).required(),
    // certificateId: Joi.string().trim().required(),
    // yearofComp: Joi.number().min(4).required(),
    userId: Joi.string().required(),
    terminalId: Joi.string().trim().allow(),
    formCode: Joi.string().trim().allow()
})

module.exports = { education }