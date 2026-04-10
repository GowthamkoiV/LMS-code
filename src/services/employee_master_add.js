'use strict';
const model = require('../models/index')
// const ping = require('ping')
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
let { hrDatabaseTransaction} = require("../services/sequelizeTransaction.service");
const { personalDetails } = require("../validation/lmsemployeepersonaldetail.validation");
// const { validate } = require('../../validations/gateEntry.validation');

module.exports = async function EMPLOYEE_MASTER_ADD(data,transaction) 
{
    // const validate = await personalDetails.validateAsync(data)
const Data = await model.lms_emp_personal_detail.create({
    organizationId: data.organizationId, institutionId: data.institutionId, groupId: data.groupId,
    employeeId: data.employeeId, employeeCode: data.employeeCode, bloodGroup: data.bloodGroup,age:data.age,
    dateOfBirth: data.dateOfBirth, religion: data.religion, motherTongue: data.motherTongue,formCode: data.formCode,
    district:data.district,parmanentCountry:data.parmanentCountry,resDistrict:data.resDistrict,
    permanentdistrict:data.permanentdistrict,
    permanentAddress:data.permanentAddress,
    permanentPostOffice:data.permanentPostOffice,
    parmanentPincode:data.parmanentPincode,
    parmanentstate:data.parmanentstate,
    permanentTaluk:data.permanentTaluk,
    emergencyContactPerson:data.emergencyContactPerson,
    emergencyContactNumber:data.emergencyContactNumber,
    relation:data.relation,
    checkAddress:data.checkAddress,
    contactPerson: data.contactPerson, contactNumber: data.contactNumber, caste: data.caste,
    passportNumber: data.passportNumber, dateOfIssue: data.dateOfIssue, dateOfExpiry: data.dateOfExpiry,
    placeIssued: data.placeIssued, address: data.address, city: data.city,taluk:data.taluk,
    state: data.state, country: data.country, resAddress: data.resAddress,
    resCity: data.resCity, resState: data.resState, resCountry: data.resCountry,
    userId: data.userId, terminalId:data.terminalId, pinCode: data.pinCode,
    postOffice: data.postOffice,resPostOffice:data.resPostOffice,resPinCode:data.resPinCode
},{
    transaction
})
return Data
}
