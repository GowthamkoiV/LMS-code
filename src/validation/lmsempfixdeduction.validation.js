"use strict";
const Joi = require("@hapi/joi");
let details = Joi.object({
    id: Joi.number().allow(),
    erCode: Joi.string().required(),
    erDescription: Joi.string().trim().required(),
    amount: Joi.number().required(),
    termsApplicable: Joi.number().allow(),
    referenceNo: Joi.string().trim().required(),
    paidAmount: Joi.number().required(),
    balanceAmount: Joi.number().required(),
    lastInstallment: Joi.number().required(),
    skipPayroll: Joi.number().required(),
    remarks: Joi.string().trim().required(),
    status: Joi.number().required(),
    noOfTerms: Joi.string().allow("",null),
    referenceNo: Joi.string().trim().allow(""),
    paidAmount: Joi.number().allow(""),
    balanceAmount: Joi.number().allow(""),
    lastInstallment: Joi.number().allow(""),
    skipPayroll: Joi.number().allow(""),
    remarks: Joi.string().trim().allow(""),
    status: Joi.number().allow(""),
})
let deduction = Joi.object({
    organizationId: Joi.number().required(),
    institutionId: Joi.number().required(),
    groupId: Joi.number().required(),
    employeeId: Joi.string().required(),
    employeeCode: Joi.string().trim().min(4).max(8).required(),
    terminalId: Joi.string().allow("",null),
    children: Joi.array().items(details),
    // erCode: Joi.string().trim().required(), 
    // erDescription: Joi.string().trim().required(), 
    // amount: Joi.number().required(), 
    // termsApplicable: Joi.string().trim().required(), 
    // terms: Joi.string().trim().required(), 
    // installmentAmount: Joi.number().required(), 
    // reference: Joi.string().trim().required(), 
    // completedTerms: Joi.string().trim().required(), 
    // paidAmount: Joi.number().required(), 
    // balance: Joi.number().required(), 
    // skip: Joi.string().trim().required(), 
    // remarks: Joi.string().trim().required(), 
    userId: Joi.string().required(),
    formName: Joi.string().trim().allow()
})
module.exports = { deduction }

