"use strict"
const Joi = require("@hapi/joi"); 

let Updateheader = Joi.object({
    id: Joi.number().required(), 
    organizationId: Joi.number().required(), 
    groupId: Joi.number().required(), 
    institutionId: Joi.number().required(), 
    employeeId: Joi.number().required(), 
    employeeGroup: Joi.number().required(), 
    employeeCode: Joi.string().trim().min(4).max(8).required(), 
    employeeName: Joi.string().trim().min(3).max(10).required(), 
    payPeriod: Joi.number().required(), 
    paidPeriod: Joi.number().required(), 
    arrearDays: Joi.number().required(), 
    lop: Joi.number().required(),
    balanceDaysToPay: Joi.number().required(), 
    noOfDaysToPay: Joi.number().required(), 
    userId: Joi.string().required(), 
    terminalId: Joi.string().trim().allow(), 
    formName: Joi.string().trim().allow()
})
module.exports = {Updateheader} 