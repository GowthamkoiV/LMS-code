"use strict";
const httpStatus = require('http-status');
const model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service');
const { studentExam } = require('../validation/studentExam.validation');
const { getRemoteAddres } = require('../services/utilsServices');
const { valid } = require('joi');


exports.createStudentResult = async (req, res, next) => {
    const transaction = await sequelizeTransaction();

    try {
        let terminalId;
        await getRemoteAddres(req).then(function (res) {
            terminalId = res;
        });

        const validate = await studentExam.validateAsync(req.body);

        let createData;

        if (validate.id) {
            createData = await model.lms_student_exam_doc_upload.update({
                studentId: validate.studentId,
                academicYear: validate.academicYear,
                departmentCode: validate.departmentCode,
                graduationType: validate.graduationType,
                courseCode: validate.courseCode,
                class: validate.class,
                section: validate.section,
                semester: validate.semester,
                examType: validate.examType,
                totalMarks: validate.totalMarks,
                marksSecured: validate.marksSecured,
                grade: validate.grade,
                uploadMarkSheet: validate.uploadMarkSheet,
                remarks: validate.remarks,
                userId: validate.userId,
                formCode: validate.formCode,
                terminalId
            }, {
                where: {
                    id: validate.id
                },
                transaction
            });
        } else {
            createData = await model.lms_student_exam_doc_upload.create({
                organizationId: validate.organizationId,
                institutionId: validate.institutionId,
                groupId: validate.groupId,
                studentId: validate.studentId,
                academicYear: validate.academicYear,
                departmentCode: validate.departmentCode,
                graduationType: validate.graduationType,
                courseCode: validate.courseCode,
                streamCode: validate.streamCode,
                class: validate.class,
                section: validate.section,
                semester: validate.semester,
                examType: validate.examType,
                totalMarks: validate.totalMarks,
                marksSecured: validate.marksSecured,
                grade: validate.grade,
                uploadMarkSheet: validate.uploadMarkSheet,
                remarks: validate.remarks,
                userId: validate.userId,
                formCode: validate.formCode,
                terminalId
            }, {
                transaction
            });
        }

        await transaction.commit();
        return res.send({
            error: false,
            message: 'Exam Results Uploaded Successfully',
            result: createData
        });
    } catch (error) {
        await transaction.rollback();
        next(error);
    }
};


exports.listOfStudentResult = async (req, res, next) => {

    try {
        let { organizationId, institutionId, groupId, grade, examval, sectionVal, semesterCodeVal, classval, courseCodeVal, graduationTypeVal, studentId, academicYear, columns } = req.body

        let searchObject = {};
        columns?.forEach((columnItem) => {
            if (columnItem?.searchable && columnItem?.search?.value) {
                Object.assign(searchObject, { [columnItem?.data]: columnItem?.search?.value });
            }
        })



        grade = searchObject?.grade ? searchObject?.grade : grade;
        academicYear = searchObject?.academicYear ? searchObject?.academicYear : academicYear;
        examval = searchObject?.examval ? searchObject?.examval : examval;
        sectionVal = searchObject?.sectionVal ? searchObject?.sectionVal : sectionVal;
        graduationTypeVal = searchObject?.graduationTypeVal ? searchObject?.graduationTypeVal : graduationTypeVal;
        semesterCodeVal = searchObject?.semesterCodeVal ? searchObject?.semesterCodeVal : semesterCodeVal;
        courseCodeVal = searchObject?.courseCodeVal ? searchObject?.courseCodeVal : courseCodeVal;
        classval = searchObject?.classval ? searchObject?.classval : classval;
        studentId = searchObject?.studentId ? searchObject?.studentId : studentId;




        let exam = examval ? sequelize.where(sequelize.col('examvalue.applicationCodeDesc'), 'LIKE', `%${examval}%`) : undefined;
        grade = grade ? sequelize.where(sequelize.col('lms_student_exam_doc_upload.grade'), 'LIKE', `%${grade}%`) : undefined;
        studentId = studentId ? sequelize.where(sequelize.col('lms_student_exam_doc_upload.studentId'), 'LIKE', `%${studentId}%`) : undefined;
        academicYear = academicYear ? sequelize.where(sequelize.col('lms_student_exam_doc_upload.academicYear'), 'LIKE', `%${academicYear}%`) : undefined;

        let classCondition = classval ? sequelize.where(sequelize.col('classValue.applicationCodeDesc'), 'LIKE', `%${classval}%`) : undefined;
        let semester = semesterCodeVal ? sequelize.where(sequelize.col('semesterCodeValue.applicationCodeDesc'), 'LIKE', `%${semesterCodeVal}%`) : undefined;
        let section = sectionVal ? sequelize.where(sequelize.col('sectionValue.applicationCodeDesc'), 'LIKE', `%${sectionVal}%`) : undefined;
        let courseCode = courseCodeVal ? sequelize.where(sequelize.col('courseCodeValue.applicationCodeDesc'), 'LIKE', `%${courseCodeVal}%`) : undefined;
        let graduationType = graduationTypeVal ? sequelize.where(sequelize.col('graduationTypeValue.applicationCodeDesc'), 'LIKE', `%${graduationTypeVal}%`) : undefined;

        const { count, rows: list } = await model.lms_student_exam_doc_upload.findAndCountAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId },
                    grade,
                    exam,
                    section,
                    semester,
                    classCondition,
                    graduationType,
                    courseCode,
                    academicYear,
                    studentId

                ]
            },
            include: [
                {
                    model: model.lms_department_master,
                    as: "departmentvalue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "graduationTypeValue",
                    required: false,
                    attributes: [],

                },
                {
                    model: model.lms_application_codes,
                    as: "courseCodeValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "semesterCodeValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "classValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "sectionValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "examvalue",
                    required: false,
                    attributes: []
                },

            ],
            attributes: {
                include: [
                    [sequelize.col("departmentvalue.departmentName"), "depName"],
                    [sequelize.col("graduationTypeValue.applicationCodeDesc"), "graduationTypeVal"],
                    [sequelize.col("courseCodeValue.applicationCodeDesc"), "courseCodeVal"],
                    [sequelize.col("semesterCodeValue.applicationCodeDesc"), "semesterCodeVal"],
                    [sequelize.col("classValue.applicationCodeDesc"), "classval"],
                    [sequelize.col("sectionValue.applicationCodeDesc"), "sectionVal"],
                    [sequelize.col("examvalue.applicationCodeDesc"), "examval"]


                ]
            },
            order: [
                ["id", "DESC"]
            ]
        })
        return res.send({
            error: false,
            message: 'List Fetched Successfully',
            result: list,
            pageCount: count
        })
    }

    catch (error) {
        next(error)
    }
}

exports.getbyIdResult = async (req, res, next) => {
    try {
        const { id } = req.body

        let list = await model.lms_student_exam_doc_upload.findAll({
            where: {
                id
            },
        })
        return res.send({
            error: false,
            message: 'List Fetched Successfully',
            result: list
        })
    }
    catch (error) {
        next(error)
    }
}