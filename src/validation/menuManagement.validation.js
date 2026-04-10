"use strict";
const Joi = require('joi');



const manageFormCode = Joi.object({
    menuName: Joi.string().required(),
    subMenu: Joi.string().allow(),
    tailMenu: Joi.string().allow(),
    pageDesc: Joi.string().allow(),
    menuOrder: Joi.number().allow(),
    icon: Joi.number().allow(),
    isSubMenu: Joi.number().allow(),
    isTailMenu: Joi.number().allow(),
    pageName: Joi.string().required(),
    isHomeMenu: Joi.number().required(),
    pageLink: Joi.string().required(),
    pageTitle: Joi.string().required(),
    userId: Joi.string().required(),
    tailMenuId:Joi.any().allow("",0,null),
    formCode: Joi.string().required(),
    linkToLab: Joi.any().allow(),
    linkToStore: Joi.any().allow(),
    linkToPharmacy: Joi.any().allow(),
    linkToCssd: Joi.any().allow(),
    linkToBioMedical: Joi.any().allow(),
    linkToOt: Joi.any().allow(),
    // formName: Joi.string().required(),
    terminalId: Joi.string().allow(),
    organizationId: Joi.number().required(),
    institutionId: Joi.number().required(),
    groupId: Joi.number().required(),
    // lineItems: Joi.array().items(lineItems)
});

const update = Joi.object({
    id: Joi.any(),
    mainMenu: Joi.string().allow(),
    subMenu: Joi.string().allow(),
    tailMenu: Joi.string().allow(),
    pageDesc: Joi.string().allow(),
    pageUrl: Joi.string().allow(),
    pageTitle: Joi.string().allow(),
    linkToLab: Joi.any().allow(),
    linkToStore: Joi.any().allow(),
    linkToPharmacy: Joi.any().allow(),
    linkToCssd: Joi.any().allow(),
    linkToBioMedical: Joi.any().allow(),
    linkToOt: Joi.any().allow(),
    organizationId: Joi.number().allow(),
    businessId: Joi.number().allow(),
    groupId: Joi.number().allow()
});



module.exports = { manageFormCode, update }