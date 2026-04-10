"use strict";
const Joi = require("@hapi/joi");

let details = Joi.object({
    id: Joi.number().allow(0),
    fromDate: Joi.string().trim().allow(),
    toDate: Joi.string().trim().allow(),
    departmentCode: Joi.string().allow(),
    experienceMonths : Joi.number().allow(),
    designationCode: Joi.string().allow(),
    companyName: Joi.string().allow(),
    jobStatus: Joi.number().allow()
})

let jobDetails = Joi.object({
    organizationId: Joi.number().required(),
    institutionId: Joi.number().required(),
    groupId: Joi.number().required(),
    employeeId: Joi.string().allow(),
    children: Joi.array().items(details),
    // fromDate: Joi.string().trim().allow(), 
    // toDate: Joi.string().trim().allow(), 
    // departmentCode: Joi.number().allow(), 
    // designationCode: Joi.number().allow(), 
    userId: Joi.string().allow(),
    formCode: Joi.string().trim().allow(),
})

module.exports = { jobDetails }