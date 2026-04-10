"use strict";
const Joi = require("@hapi/joi")


let TimeTabledetail = Joi.object({
    id: Joi.number().allow(),
    timetableCode :Joi.string().allow(""),
    day :Joi.string().allow(""),
    subjectCode: Joi.string().allow(""),
    fromTime: Joi.string().allow(""),
    toTime: Joi.string().allow(""),
    tutorCode:Joi.string().allow(""),
    userId:Joi.string().allow(""),
    terminalId:Joi.string().allow(""),
    formCode:Joi.string().allow(""),
})

let TimeTableHeader = joi.object({
    id: Joi.number().allow(0),
    timetableCode :Joi.string().allow(""),
    departmentCode : Joi.string().allow(""),  
    courseCode :Joi.string().allow(""),
    year : Joi.string().allow(""),
    semester :Joi.string().allow(""),
    section:Joi.string().allow(""),
    userId:Joi.string().allow(""),
    terminalId:Joi.string().allow(""),
    formCode :Joi.string().allow(""),
})

module.exports = {
    TimeTabledetail, TimeTableHeader
}