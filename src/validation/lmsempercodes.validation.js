"use strict";
const Joi = require("@hapi/joi");

let codes = Joi.object({
    organizationId: Joi.number().required(), 
    institutionId: Joi.number().required(), 
    groupId: Joi.number().required(), 
    erCode: Joi.string().trim().required(), 
    erDesc: Joi.string().trim().required(), 
    erShortDesc: Joi.string().trim().required(), 
    erCategory: Joi.number().required(), 
    erType: Joi.number().required(), 
    employeeCode: Joi.number().required(), 
    employeeName: Joi.string().trim().min(3).required(), 
    postpayrollNeeded: Joi.string().trim().min(5).max(10).required(), 
    bonusinclusion: Joi.string().trim().required(), 
    applicabletoIncomeTax: Joi.string().trim().min(3).max(6).required(), 
    attendanceDependance: Joi.string().trim().min(1).max(3).required(), 
    basicDependant: Joi.string().trim().required(), 
    loanorAdvanceId: Joi.number().required(), 
    includeInPaySlip: Joi.number().required(), 
    partialdednAllowed: Joi.string().trim().required(), 
    extPaymentId: Joi.string().trim().required(), 
    amount: Joi.number().required(), 
    itHead: Joi.string().trim().required(), 
    accountCode: Joi.string().trim().required(), 
    includeInOthers: Joi.string().trim().required(), 
    reportingSerialNumber: Joi.number().required(), 
    userId: Joi.string().required(), 
    terminalId: Joi.string().trim().required(), 
    formName: Joi.string().trim().required()
})

module.exports = {codes}