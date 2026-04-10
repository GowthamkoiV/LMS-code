"use strict"
const Joi = require("@hapi/joi"); 


let childrens=Joi.object({

    id: Joi.number().allow(0), 
    educationLevel: Joi.string().required(), 
    discipline: Joi.string().trim().required(), 
    institution: Joi.string().trim().required(), 
    university: Joi.string().required(), 
    percentage: Joi.number().required(), 
    grade: Joi.string().trim().allow("",null), 
    KMC: Joi.any().allow("",0,null), 
    certificateId: Joi.string().required(), 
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
    formCode: Joi.string().trim().allow(),
    children:Joi.array().items(childrens)
})

module.exports = {updateeducation}