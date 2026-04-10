"use strict"
const Joi = require('joi');

const createUserSchema = Joi.object({
    organizationId: Joi.number().required(),
    groupId: Joi.number().required(),
    institutionId: Joi.number().required(),
    firstName: Joi.string().trim().allow(""),
    SecondName: Joi.string().trim().allow(""),
    userName: Joi.string().trim().allow(""),
    email: Joi.string().trim().email().allow("").required(),
    mobileNumber: Joi.string().trim().allow(""),
    addressline1: Joi.string().trim().allow(""),
    country: Joi.number().allow(0),
    state: Joi.number().allow(0),
    city: Joi.number().allow(0),
    pincode: Joi.number().allow(0),
    gender:Joi.number().allow(0),
    hospitalNumber: Joi.number().allow(0),
    department: Joi.string().trim().allow(""),
    employeeId: Joi.string().allow(0, ""),
    role: Joi.number().allow(0),
    userTypeId: Joi.number().allow(0),
    roleTypeId: Joi.number().allow(0),
    businessIdValue: Joi.string().trim().allow(""),
    password: Joi.string().trim().allow(""),
    terminalId: Joi.string().trim().allow(""),
    formName: Joi.string().trim().allow(""),
    userSignature: Joi.string().allow(""),
    loginIdValue: Joi.string().allow(""),
    parentURL: Joi.string().allow(""),
    userId: Joi.string().allow(""),
});

module.exports = { createUserSchema };