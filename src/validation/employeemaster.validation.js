"use strict";
const Joi = require("@hapi/joi"); 

let attendance = Joi.object({
    organizationId: Joi.number().required(),
    institutionId: Joi.number().required(), 
    groupId: Joi.number().required(), 
    monthYear: Joi.number().required(), 
    employeeId: Joi.number().required(), 
    employeeCode: Joi.string().trim().min(4).max(8).required(), 
    employeeName: Joi.string().trim().min(3).max(10).required(), 
    payperiod: Joi.number().required(), 
    workingDays: Joi.number().required(), 
    holiDays: Joi.number().required(), 
    weeklyOffs: Joi.number().required(), 
    attendedDays: Joi.number().required(), 
    absentDays: Joi.number().required(), 
    lateComingDays: Joi.number().required(), 
    arrearDays: Joi.number().required(), 
    payableDays: Joi.number().required(), 
    userId: Joi.string().required(), 
    terminalId: Joi.string().trim().required(), 
    formName: Joi.string().trim().required()
})
module.exports = {attendance}; 