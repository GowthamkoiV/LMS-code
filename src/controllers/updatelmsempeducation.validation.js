"use strict"
const Joi = require("@hapi/joi"); 


let childrens=Joi.object({

    id: Joi.number().allow(0), 
    educationLevel: Joi.string().required(), 
    discipline: Joi.string().trim().required(), 
    institution: Joi.string().trim().required(), 
    university: Joi.string().required(), 
    percentage: Joi.string().trim().required(), 
    grade: Joi.string().trim().required(), 
    certificateId: Joi.string().trim().required(), 
    yearOfPassing: Joi.number().required(),
    status:Joi.number().allow(0),
    educationStatus:Joi.number().allow(0)

})

let updateeducation = Joi.object({
   
    organizationId: Joi.number().required(), 
    institutionId: Joi.number().required(), 
    groupId: Joi.number().required(), 
    employeeId: Joi.string().required(), 
    
    userId: Joi.string().required(), 
    terminalId: Joi.string().trim().allow(), 
    formName: Joi.string().trim().allow(),
    children:Joi.array().items(childrens)
})

module.exports = {updateeducation}