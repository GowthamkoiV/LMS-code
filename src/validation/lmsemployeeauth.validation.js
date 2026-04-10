"use strict";

const Joi = require("@hapi/joi")
let attach = Joi.object({
    authorizationType: Joi.string().allow(""),
    authorizationLevel: Joi.string().allow("",0,null),
    role: Joi.string().allow(""),
    userNames: Joi.string().allow("",null),

})

let createAuth = Joi.object({
    organizationId: Joi.number().allow(0),
    groupId: Joi.number().allow(0),
    institutionId: Joi.number().allow(0),
    employeeCode: Joi.string().allow(""),
    formName: Joi.string().trim().allow(""),
    userId: Joi.string().trim().allow(""),
    terminalId: Joi.string().trim().allow(""),
    childrens: Joi.array().items(attach),

})
let attach1 = Joi.object({
    authorizationType: Joi.string().allow(""),
    authorizationLevel: Joi.string().allow("",0,null),
    role: Joi.string().allow(""),
    id: Joi.number().allow(""),
    userNames: Joi.string().allow("",null),

})

let updateAuth = Joi.object({
    id: Joi.number().required(),
    organizationId: Joi.number().allow(0),
    groupId: Joi.number().allow(0),
    institutionId: Joi.number().allow(0),
    employeeCode: Joi.string().allow(""),
    formName: Joi.string().trim().allow(""),
    userId: Joi.string().trim().allow(""),
    terminalId: Joi.string().trim().allow(""),
    childrens: Joi.array().items(attach1),

})

module.exports = { createAuth, updateAuth };