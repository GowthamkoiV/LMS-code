"use strict"
const Joi = require("@hapi/joi"); 

let obj = Joi.object({
  employeeGroup: Joi.number().required(), 
  activeStatus: Joi.number().allow(), 
})
let updatedesignation = Joi.object({
  id: Joi.number().allow(0), 
  organizationId: Joi.number().required(), 
  groupId: Joi.number().required(), 
  institutionId: Joi.number().required(), 
  designationCode: Joi.number().required(), 
  userId: Joi.string().required(), 
  terminalId: Joi.string().trim().required(), 
  formName: Joi.string().trim().required(),
  children: Joi.array().items(obj)
})

module.exports = {updatedesignation}