"use strict";
const Joi = require("@hapi/joi")


let courseChildren = Joi.object({
    id: Joi.number().allow(),
    graduationType: Joi.string().allow(""),
    academicYear: Joi.string().allow(""),
    subCourse: Joi.string().allow(""),
    departmentCode: Joi.string().allow(""),
    courseCode: Joi.string().allow(""),
    streamCode: Joi.string().allow(""),
    graduation: Joi.string().allow(""),
    year: Joi.string().allow(""),
    semester: Joi.string().allow(""),
    section: Joi.string().allow(""),
    subjectCode: Joi.string().allow(""),
    academicYear: Joi.string().allow(),
    fromDate: Joi.string().allow(""),
    toDate: Joi.string().allow("")
})

let updatecourse = Joi.object({
    id: Joi.number().allow(),
    organizationId: Joi.number().required(),
    groupId: Joi.number().required(),
    institutionId: Joi.number().required(),
    graduationType: Joi.string().allow(""),
    departmentCode: Joi.string().allow(""),
    courseCode: Joi.string().allow(""),
    streamCode: Joi.string().allow(""),
    graduation: Joi.string().allow(""),
    year: Joi.string().allow(""),
    semester: Joi.string().allow(""),
    section: Joi.string().allow(""),
    subjectCode: Joi.string().allow(""),
    academicYear: Joi.string().allow(),
    fromDate: Joi.string().allow(""),
    toDate: Joi.string().allow(""),
    userId: Joi.string().allow("")
})

let departmentChildren = Joi.object({
    id: Joi.number().allow(),
    departmentType: Joi.string().allow(""),
    departmentCode: Joi.string().allow(""),
    departmentShortName: Joi.string().allow(""),
    departmentName: Joi.string().allow(""),
    departmentStatus: Joi.string().allow("")
})


let departmentMaster = Joi.object({
    id: Joi.number().allow(),
    organizationId: Joi.number().required(),
    groupId: Joi.number().required(),
    institutionId: Joi.number().required(),
    departmentCode: Joi.string().allow(""),
    academicYear: Joi.string().allow("", 0, null),
    courseDetails: Joi.array().items(courseChildren),
    departmentDetails: Joi.array().items(departmentChildren),
    userId: Joi.string().required(),
    formCode: Joi.string().required(),
    isActive: Joi.number().allow(),
    isDeleted: Joi.number().allow(),
})

let updateDepartment = Joi.object({
    id: Joi.number().allow(),
    departmentType: Joi.string().allow(""),
    departmentCode: Joi.string().allow(""),
    departmentShortName: Joi.string().allow(""),
    departmentName: Joi.string().allow(""),
    organizationId: Joi.number().required(),
    groupId: Joi.number().required(),
    institutionId: Joi.number().required(),
    userId: Joi.string().required(),
    formCode: Joi.string().required(),
    departmentStatus: Joi.string().allow("")
})

let documentChildren = Joi.object({

    id: Joi.number().allow(0),
    topicName: Joi.string().allow(""),
    contentType: Joi.string().allow(""),
    thumbNailImage: Joi.string().allow(""),
    documentName: Joi.string().allow(""),
    filePath: Joi.string().allow(""),
    file: Joi.string().allow(""),
    fileType: Joi.string().allow(""),
    sourceType: Joi.string().allow(""),

})

let mcqDetails = Joi.object({
    id: Joi.number().allow(0),
    syllabusId: Joi.string().allow(""),
    questionId: Joi.string().allow(""),
    questions: Joi.string().allow(""),
    options: Joi.array().allow(""),
    questionImage:Joi.string().allow(""),
    remarksImage:Joi.string().allow(""),
    contentType:Joi.string().allow(),
    answer: Joi.string().allow(""),
    remarks: Joi.string().allow(""),

})

let syllabusMaster = Joi.object({

    id: Joi.number().allow(),
    organizationId: Joi.number().required(),
    groupId: Joi.number().required(),
    institutionId: Joi.number().required(),
    syllabusId: Joi.string().allow(""),
    academicYear: Joi.string().required(),
    graduationType: Joi.string().allow(""),
    departmentCode: Joi.string().allow(""),
    courseCode: Joi.string().allow(""),
    streamCode: Joi.string().allow(""),
    year: Joi.string().allow(""),
    semester: Joi.string().allow(""),
    section: Joi.string().allow(""),
    encryptionKey: Joi.string().allow(""),
    subjectCode: Joi.string().allow(""),
    chapter: Joi.string().allow(""),
    folderId: Joi.string().allow(""),
    userId: Joi.string().required(),
    formCode: Joi.string().required(),
    documentDetails: Joi.array().items(documentChildren),
    mcqData: Joi.array().items(mcqDetails),
    chapterThumbnail: Joi.string().allow(""),
    topicId: Joi.string().allow(""),
    foldercodevalue: Joi.string().allow("")
})

let subtopicChildrens = Joi.object({
    oldSubTopicid: Joi.string().allow("", 0),
    thumbNailImage: Joi.string().required(),
    subTopicName: Joi.string().required(),
    startTime: Joi.string().required(),
    endTime: Joi.string().allow(""),
    id:Joi.any(),
    subTopicId:Joi.number().allow(0)
})

let videoSubTopics = Joi.object({
    organizationId: Joi.number().required(),
    groupId: Joi.number().required(),
    institutionId: Joi.number().required(),
    userId: Joi.string().required(),
    formCode: Joi.string().required(),
    topicId: Joi.number().required(),
    topicCode: Joi.string().required(),
    documentId: Joi.string().required(),
    subtopicDetails: Joi.array().items(subtopicChildrens),
})

module.exports = {
    departmentMaster, syllabusMaster, updateDepartment, updatecourse, videoSubTopics
}

