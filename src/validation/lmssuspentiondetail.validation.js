"use strict";
const Joi = require('@hapi/joi');

let details = Joi.object({
    id: Joi.number().allow(),
    suspensionDate: Joi.string().trim().allow(),
    noOfDays: Joi.number().allow(),
    revokeDate: Joi.string().trim().allow(),
    suspensionReason: Joi.string().trim().allow(),
    remarks: Joi.string().trim().allow()
})

let suspensionDetails = Joi.object({
    organizationId: Joi.number().allow(),
    institutionId: Joi.number().allow(),
    groupId: Joi.number().allow(),
    employeeId: Joi.string().allow(),
    children: Joi.array().items(details),
    // suspensionDate: Joi.string().trim().allow(), 
    // noOfDays: Joi.number().allow(), 
    // revokeDate: Joi.string().trim().allow(), 
    // suspensionReason: Joi.string().trim().allow(), 
    // remarks: Joi.string().trim().allow(), 
    userId: Joi.string().required(),
    formCode: Joi.string().trim().allow()
})

module.exports = { suspensionDetails }