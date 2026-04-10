"use strict";
const Joi = require("@hapi/joi")


let courseLink = Joi.object({
    id: Joi.number().allow(0),
    departmentCode: Joi.string().allow(""),
    courseCode: Joi.string().allow(""),
    streamCode: Joi.string().allow(""),
    year: Joi.string().allow(""),
    semester: Joi.string().allow(""),
    section: Joi.string().allow(""),
    subjectCode: Joi.string().allow(""),
    loginId: Joi.string().allow(""),
    loginIdVal: Joi.string().allow(""),

})

let user = Joi.object({
    id: Joi.number().allow(),
    organizationId: Joi.number().required(),
    groupId: Joi.number().required(),
    institutionId: Joi.number().required(),
    userName: Joi.string().allow(""),
    email: Joi.string().allow(""),
    isSuperAdmin: Joi.number().required(),
    firstName: Joi.string().allow(""),
    SecondName: Joi.string().allow(""),
    displayName: Joi.string().allow(""),
    dateOfBirth: Joi.string().allow(""),
    gender: Joi.string().allow(""),
    addressline1: Joi.string().allow(""),
    country: Joi.string().allow(""),
    state: Joi.string().allow(""),
    city: Joi.string().allow(""),
    pincode: Joi.number().required(),
    role: Joi.string().allow(""),
    roleTypeId: Joi.string().allow(""),
    employeeId: Joi.string().allow(""),
    userType: Joi.string().allow(""),
    password: Joi.string().allow(""),
    encryptedPassword: Joi.string().allow(""),
    mobileNumber: Joi.number().allow(""),
    uuid: Joi.string().allow(""),
    userId: Joi.string().required(),
    formCode: Joi.string().required(),
    isActive: Joi.number().allow(),
    isDeleted: Joi.number().allow(),
    loginIdVal: Joi.string().allow(""),
    courseLink: Joi.array().items(courseLink)
})

let studentSubjectLink = Joi.object({
    id: Joi.number().allow(0),
    academicYear: Joi.string().allow(""),
    graduationType: Joi.string().allow(""),
    departmentCode: Joi.string().allow(""),
    courseCode: Joi.string().allow(""),
    streamCode: Joi.string().allow(""),
    year: Joi.string().allow(""),
    semester: Joi.string().allow(""),
    section: Joi.string().allow(""),
    subjectCode: Joi.string().allow(""),
    loginId: Joi.string().allow(""),
    studentId: Joi.string().allow(""),
    loginIdVal: Joi.string().allow(""),

})


let student = Joi.object({

    organizationId: Joi.number().required(),
    groupId: Joi.number().required(),
    institutionId: Joi.number().required(),
    userName: Joi.string().allow(""),
    email: Joi.string().allow(""),
    firstName: Joi.string().allow(""),
    SecondName: Joi.string().allow(""),
    displayName: Joi.string().allow(""),
    dateOfBirth: Joi.string().allow(""),
    gender: Joi.string().allow(""),
    addressline1: Joi.string().allow(""),
    country: Joi.string().allow(""),
    state: Joi.string().allow(""),
    city: Joi.string().allow(""),
    pincode: Joi.number().allow(),
    role: Joi.string().allow(""),
    roleTypeId: Joi.string().allow(""),
    employeeId: Joi.string().allow(""),
    userType: Joi.string().allow(""),
    UserType: Joi.string().allow(""),
    password: Joi.string().allow(""),
    studentId: Joi.string().allow(""),
    encryptedPassword: Joi.string().allow(""),
    mobileNumber: Joi.number().allow(""),
    uuid: Joi.string().allow(""),
    userId: Joi.string().required(),
    formCode: Joi.string().required(),
    isActive: Joi.number().allow(),
    isDeleted: Joi.number().allow(),
    loginIdVal: Joi.string().allow(""),
    studentDetails: Joi.array().items(studentSubjectLink),
    bulkStudentDetails: Joi.array()
})
let courseData = Joi.object({
    academicYear: Joi.string().allow(""),
    graduationType: Joi.string().allow(""),
    departmentCode: Joi.string().allow(""),
    courseCode: Joi.string().allow(""),
    streamCode: Joi.string().allow(""),
    year: Joi.string().allow(""),
    semester: Joi.string().allow(""),
    section: Joi.string().allow(""),
    subjectCode: Joi.string().allow(""),
})

let courseDetails = Joi.object({
    organizationId: Joi.number().allow(0),
    groupId: Joi.number().allow(0),
    institutionId: Joi.number().allow(0),
    userId: Joi.string().required(),
    employeeId: Joi.string().required(),
    formCode: Joi.string().allow(""),
    terminalId: Joi.string().allow("", null),
    userType: Joi.string().allow(""),
    children: Joi.array().items(courseData),
    studentDetails: Joi.array().items(studentSubjectLink)


})
let courseData1 = Joi.object({
    academicYear: Joi.string().allow(""),
    graduationType:Joi.string().allow(""),
    departmentCode: Joi.string().allow(""),
    courseCode: Joi.string().allow(""),
    streamCode: Joi.string().allow(""),
    year: Joi.string().allow(""),
    semester: Joi.string().allow(""),
    section: Joi.string().allow(""),
    subjectCode: Joi.string().allow(""),
    id: Joi.number().allow(0),

})
let updateCourseDetails = Joi.object({
    organizationId: Joi.number().allow(0),
    groupId: Joi.number().allow(0),
    institutionId: Joi.number().allow(0),
    employeeId: Joi.string().allow(),
    userId: Joi.string().required(),
    formCode: Joi.string().allow(""),
    terminalId: Joi.string().allow("", null),
    userType: Joi.string().allow(""),
    children: Joi.array().items(courseData1),
    studentDetails: Joi.array().items(studentSubjectLink)



})

module.exports = {
    user, student, courseDetails, updateCourseDetails
}

