"use strict";
const Joi = require("@hapi/joi");

let feeMaster = Joi.object({
    id: Joi.number().allow(0),
    organizationId: Joi.number().required(),
    groupId: Joi.number().required(),
    institutionId: Joi.number().required(),
    feeType: Joi.string().allow(),
    feeGroup: Joi.string().allow(),
    feeClass: Joi.string().allow(),
    feeCode: Joi.string().allow(),
    feeName: Joi.string().allow(),
    feeDisplayName: Joi.string().allow(),
    rate: Joi.number().allow(),
    rateEditable: Joi.number().allow(0),
    userId: Joi.string().required(),
    formCode: Joi.string().required(),
})

let feePackageDetails = Joi.object({
    id: Joi.number().allow(0),
    feeType: Joi.string().allow(),
    feeGroup: Joi.string().allow(),
    feeClass: Joi.string().allow(),
    feeCode: Joi.string().allow(),
    rate: Joi.number().allow(),
    packageCode: Joi.string().allow("")

})

let feePackage = Joi.object({
    id: Joi.number().allow(0),
    organizationId: Joi.number().required(),
    groupId: Joi.number().required(),
    institutionId: Joi.number().required(),
    academicYear: Joi.string().allow(""),
    graduationType: Joi.string().allow(""),
    graduation: Joi.string().allow(""),
    departmentCode: Joi.string().allow(""),
    courseCode: Joi.string().allow(""),
    streamCode: Joi.string().allow(""),
    year: Joi.string().allow(""),
    semester: Joi.string().allow(""),
    packageName: Joi.string().allow(""),
    packageCode: Joi.string().allow(""),
    totalAmount: Joi.number().allow(0, 0.00),
    userId: Joi.string().required(),
    formCode: Joi.string().required(),
    packageDetails: Joi.array().items(feePackageDetails)
})


let feeLinkDetails = Joi.object({
    feeType: Joi.string().required(),
    feeGroup: Joi.string().required(),
    feeClass: Joi.string().required(),
    feeCode: Joi.string().required(),
    payableAmount: Joi.number().required(),
    paidAmount: Joi.number().required(),
})

let breakUp = Joi.object({
    month: Joi.string().required(),
    monthOrder: Joi.number().required(),
    amount: Joi.number().required(),
    paidAmount: Joi.number().required(),
    balanceAmount: Joi.number().required(),
    paymentStatus: Joi.string().required(),
})

let studentFeeLink = Joi.object({
    id: Joi.number().allow(0),
    organizationId: Joi.number().required(),
    groupId: Joi.number().required(),
    institutionId: Joi.number().required(),
    acdemicYear: Joi.string().required(),
    studentCode: Joi.string().allow(""),
    studentId: Joi.string().allow(""),
    packageCode: Joi.string().allow(""),
    feeCollectionPeriod: Joi.string().allow(""),
    totalAmount: Joi.number().allow(0, 0.00),
    collectedAmount: Joi.number().allow(0, 0.00),
    userId: Joi.string().required(),
    formCode: Joi.string().required(),
    studentFeeDetails: Joi.array().items(feeLinkDetails),
    breakUpDetails: Joi.array().items(breakUp)

})

let collectionDetails = Joi.object({
    month: Joi.string().allow(""),
    feeType: Joi.string().allow(""),
    feeGroup: Joi.string().allow(""),
    feeClass: Joi.string().allow(""),
    feeCode: Joi.string().allow(""),
    rate: Joi.number().allow(0.00),
    discountInPercentage: Joi.number().allow(0.00),
    discountAmount: Joi.number().allow(0.00),
    total: Joi.number().allow(0.00),
    remarks: Joi.string().allow(""),
    paymentStatus: Joi.string().allow(""),
    packageCode: Joi.string().allow("")
})

let transaction = Joi.object({
    chequeNumber: Joi.number().allow(0),
    chequeDate: Joi.string().allow(""),
    drawBank: Joi.string().allow(""),
    chequeName: Joi.string().allow(""),
    cardType: Joi.string().allow(""),
    cardNumber: Joi.string().allow(""),
    serviceCharge: Joi.number().allow(0, 0.00),
    batchNumber: Joi.string().allow(""),
    cardExpiry: Joi.string().allow(""),
    cardHolderName: Joi.string().allow(""),
    cardHolderphNumber: Joi.number().allow(0, 0.00),
    totalAmount: Joi.number().allow(0, 0.00),
    cardTerminalId: Joi.string().allow(""),
    mobileWalletType: Joi.string().allow(""),
    branchName: Joi.string().allow(""),
    signatory1Code: Joi.string().allow(""),
    signatory2Code: Joi.string().allow(""),
    residantAt: Joi.string().allow(""),
    stdGuardianName: Joi.string().allow(""),
    policaStation: Joi.string().allow(""),
    phoneNumber: Joi.number().allow(0),
    referenceNumber: Joi.string().allow(""),
    approvedAmount: Joi.number().allow(0, 0.00),
    totalAmount: Joi.number().required(),
    totalDiscount: Joi.number().required(),
    netAmount: Joi.number().required(),
    collectedAmount: Joi.number().required(),
})

let feeCollection = Joi.object({
    organizationId: Joi.number().required(),
    groupId: Joi.number().required(),
    institutionId: Joi.number().required(),
    financialYear: Joi.number().required(),
    transactionId: Joi.number().allow(),
    transactionNumber: Joi.number().allow(),
    academicYear: Joi.string().allow(""),
    studentCode: Joi.string().allow(""),
    studentId: Joi.string().allow(""),
    packageCode: Joi.string().allow(""),
    totalAmount: Joi.number().allow(0, 0.00),
    totalDiscount: Joi.number().allow(0, 0.00),
    netAmount: Joi.number().allow(0, 0.00),
    collectedAmount: Joi.number().allow(0, 0.00),
    paymentMode: Joi.string().allow(""),
    userId: Joi.string().allow(""),
    formCode: Joi.string().allow(""),
    feeDetails: Joi.array().items(collectionDetails),
    transactionDetails: Joi.array().items(transaction)
})


module.exports = { feeMaster, feePackage, studentFeeLink, feeCollection }