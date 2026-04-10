"use strict";
const Joi = require("@hapi/joi");

let studentExam = Joi.object({
    id: Joi.number().allow(""),
    organizationId: Joi.number().allow(0),
    institutionId: Joi.number().allow(0), 
    groupId: Joi.number().allow(0), 
    academicYear :Joi.string().allow(""),
    departmentCode :Joi.string().allow(""),
    graduationType :Joi.string().allow(""),
    courseCode :Joi.string().allow(""),
    streamCode:Joi.string().allow(""),
    semester :Joi.string().allow(""),
    studentId :Joi.string().allow(""),
    class : Joi.string().allow(""),  
    section :Joi.string().allow(""),
    examType : Joi.string().allow(""),
    totalMarks :Joi.number().allow(""),
    marksSecured:Joi.number().allow(""),
    grade:Joi.string().allow(""),
    uploadMarkSheet:Joi.string().allow(""),
    remarks:Joi.string().allow(""),
    userId:Joi.string().allow(""),
    terminalId:Joi.string().allow(""),
    formCode :Joi.string().allow(""),
})

module.exports = {studentExam}

