const model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service');
const { departmentMaster, updateDepartment, updatecourse } = require('../validation/departmentMaster.validation');
const { getRemoteAddres } = require('../services/utilsServices')
const getmac = require('getmac');
const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const crypto = require('crypto');


exports.checkDepartmentCode = async (req, res, next) => {
    try {

        const { organizationId, groupId, institutionId, departmentCode } = req.body

        let findIf = await model.lms_department_master.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { departmentCode }
                ]
            },
            raw: true
        })

        return res.status(200).json({
            error: false,
            message: `${findIf.departmentShortName}, This Short name already exist.Kindly provide another Name`
        })


    } catch (error) {
        next(error)
    }
}

exports.createDepartmentMaster = async (req, res, next) => {

    const transaction = await sequelizeTransaction()
    try {

        let terminalId;
        await getRemoteAddres(req).then(function (res) {
            terminalId = res
        });

        const validate = await departmentMaster.validateAsync(req.body)



        for (let i = 0; i < validate.departmentDetails.length; i++) {
            let create = await model.lms_department_master.create({
                ...validate, terminalId, ...validate.departmentDetails[i]
            }, { transaction })
        }

        await transaction.commit()
        return res.status(200).json({
            error: false,
            message: "Department details created!"
        })


    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}

exports.updateDepartment = async (req, res, next) => {
    const transaction = await sequelizeTransaction()

    try {


        let terminalId;
        await getRemoteAddres(req).then(function (res) {
            terminalId = res
        });

        const validate = await updateDepartment.validateAsync(req.body)

        let update = await model.lms_department_master.update({
            ...validate, terminalId
        }, {
            where: {
                [Op.and]: [
                    { organizationId: validate.organizationId },
                    { institutionId: validate.institutionId },
                    { groupId: validate.groupId },
                    { departmentCode: validate.departmentCode },
                    { id: validate.id }
                ]
            },
            transaction
        })

        await transaction.commit()
        return res.status(200).json({
            error: false,
            message: "Department updated successfully!"
        })


    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}

exports.syllabusSubjectDetails1 = async (req, res, next) => {
    console.log ("exports.syllabusSubjectDetail - 1 ")
    try {
        let { organizationId, groupId, institutionId, year } = req.body;
        year = year ? { year } : undefined
        let list = await model.lms_syllabus_master.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    year
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "subjectCodevalue",
                    required: true,
                    attributes: []
                },
            ],
            attributes: {
                include: [
                    [sequelize.col("subjectCodevalue.applicationCodeDesc"), "subjectName"],
                ]
            },
            //group: ["subjectCode"],
            order: [
                ["id", "DESC"]
            ],logging: console.log,
        })
        return res.status(200).json({
            error: false,
            result: list
        })
    } catch (error) {
        next(error)
    }
}


exports.departmentsList = async (req, res, next) => {
    try {
        let { organizationId, groupId, institutionId, departmentCode, departmentName, departmentStatusVal, departmentTypeVal, columns } = req.body;

        let searchObject = {};
        columns?.forEach((columnItem) => {
            if (columnItem?.searchable && columnItem?.search?.value) {
                Object.assign(searchObject, { [columnItem?.data]: columnItem?.search?.value });
            }
        });

        departmentTypeVal = searchObject?.departmentTypeVal ? searchObject?.departmentTypeVal : departmentTypeVal;
        departmentStatusVal = searchObject?.departmentStatusVal ? searchObject?.departmentStatusVal : departmentStatusVal;
        departmentName = searchObject?.departmentName ? searchObject?.departmentName : departmentName;
        departmentCode = searchObject?.departmentCode ? searchObject?.departmentCode : departmentCode;

        let departmentType = departmentTypeVal ? sequelize.where(sequelize.col('departmentTypeValue.applicationCodeDesc'), 'LIKE', `%${departmentTypeVal}%`) : undefined;
        departmentName = departmentName ? sequelize.where(sequelize.col('lms_department_master.departmentName'), 'LIKE', `%${departmentName}%`) : undefined;
        departmentCode = departmentCode ? sequelize.where(sequelize.col('lms_department_master.departmentCode'), 'LIKE', `%${departmentCode}%`) : undefined;
        let departmentStatus = departmentStatusVal ? sequelize.where(sequelize.col('departmentStatusValue.applicationCodeDesc'), 'LIKE', `%${departmentStatusVal}%`) : undefined;

        // const limit = 20;
        // const offset = (page && !isNaN(page)) ? (page - 1) * limit : 0;

        let { count, rows: list } = await model.lms_department_master.findAndCountAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    departmentCode,
                    departmentStatus,
                    departmentType,
                    departmentName,
                ],
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "departmentTypeValue",
                    required: false,
                    attributes: [],
                },
                {
                    model: model.lms_application_codes,
                    as: "departmentStatusValue",
                    required: false,
                    attributes: [],
                },
            ],
            attributes: {
                include: [
                    [sequelize.col("departmentTypeValue.applicationCodeDesc"), "departmentTypeVal"],
                    [sequelize.col("departmentStatusValue.applicationCodeDesc"), "departmentStatusVal"],
                ],
            },
            order: [
                ["id", "DESC"],
            ],
            // limit,
            // offset,
        });

        if (list.length == 0) {
            return res.status(200).json({
                error: true,
                message: "No data found!",
            });
        } else {
            return res.status(200).json({
                error: false,
                result: list,
                pageCount: count,
            });
        }
    } catch (error) {
        next(error);
    }
};



exports.departmentlistById = async (req, res, next) => {
    try {

        const { organizationId, groupId, institutionId, id } = req.body

        if (!id) {

            return res.status(200).json({
                error: true,
                message: "DepartmentCode is required "
            })
        }

        let list = await model.lms_department_master.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { id }
                ]
            }
        })

        if (!list) {

            return res.status(200).json({
                error: true,
                message: "No details found!"
            })
        }
        else {
            return res.status(200).json({
                error: false,
                result: list
            })
        }



    } catch (error) {
        next(error)
    }
}


//department course link


exports.linkCourseTodepartment = async (req, res, next) => {

    const transaction = await sequelizeTransaction()
    try {

        let terminalId;
        await getRemoteAddres(req).then(function (res) {
            terminalId = res
        });

        let validate = await departmentMaster.validateAsync(req.body)

        for (let i = 0; i < validate.courseDetails.length; i++) {


            let create = await model.lms_department_course_link.create({
                ...validate,
                ...validate.courseDetails[i],
                terminalId
            }, { transaction })


        }

        await transaction.commit()
        return res.status(200).json({
            error: false,
            message: "Course details created successfully!"
        })


    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}


exports.updateCourse = async (req, res, next) => {

    const transaction = await sequelizeTransaction()
    try {

        let terminalId;
        await getRemoteAddres(req).then(function (res) {
            terminalId = res
        });

        const validate = await updatecourse.validateAsync(req.body)

        let update = await model.lms_department_course_link.update({

            graduationType: validate.graduationType,
            graduation: validate.graduation,
            academicYear: validate.academicYear,
            year: validate.year,
            semester: validate.semester,
            section: validate.section,
            departmentCode: validate.departmentCode,
            courseCode: validate.courseCode,
            streamCode: validate.streamCode,
            academicYear: validate.academicYear,
            subjectCode: validate.subjectCode,
            fromDate: validate.fromDate,
            toDate: validate.toDate,
            userId: validate.userId,
            terminalId
        }, {
            where: {
                [Op.and]: [
                    { id: validate.id },
                    { organizationId: validate.organizationId },
                    { institutionId: validate.institutionId },
                    { groupId: validate.groupId }
                ]
            }
        })


        await transaction.commit()
        return res.status(200).json({
            error: false,
            message: "Course details updated successfully!"
        })

    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}

exports.listOfCourses = async (req, res, next) => {
    try {

        let { organizationId, institutionId, groupId, departmentName, courseVal, columns, graduationTypeVal, graduation, yearVal, semesterVal,
            sectionVal, subjectCodeVal, academicYear, fromDate, toDate } = req.body


        let searchObject = {};
        columns?.forEach((columnItem) => {
            if (columnItem?.searchable && columnItem?.search?.value) {
                Object.assign(searchObject, { [columnItem?.data]: columnItem?.search?.value });
            }
        })



        graduationTypeVal = searchObject?.graduationTypeVal ? searchObject?.graduationTypeVal : graduationTypeVal;
        // graduation = searchObject?.graduation ? searchObject?.graduation : graduation;
        yearVal = searchObject?.yearVal ? searchObject?.yearVal : yearVal;
        semesterVal = searchObject?.semesterVal ? searchObject?.semesterVal : semesterVal;
        sectionVal = searchObject?.sectionVal ? searchObject?.sectionVal : sectionVal;
        courseVal = searchObject?.courseVal ? searchObject?.courseVal : courseVal;
        subjectCodeVal = searchObject?.subjectCodeVal ? searchObject?.subjectCodeVal : subjectCodeVal;
        academicYear = searchObject?.academicYear ? searchObject?.academicYear : academicYear;
        departmentName = searchObject?.departmentName ? searchObject?.departmentName : departmentName;
        fromDate = searchObject?.fromDate ? searchObject?.fromDate : undefined;
        toDate = searchObject?.toDate ? searchObject?.toDate : undefined;






        let graduationType = graduationTypeVal ? sequelize.where(sequelize.col('graduationTypevalue.applicationCodeDesc'), 'LIKE', `%${graduationTypeVal}%`) : undefined;
        //   graduation = graduation ? sequelize.where(sequelize.col('graduationvalue.applicationCodeDesc'), 'LIKE', `%${graduation}%`) : undefined;
        let year = yearVal ? sequelize.where(sequelize.col('yearvalue.applicationCodeDesc'), 'LIKE', `%${yearVal}%`) : undefined;
        let semester = semesterVal ? sequelize.where(sequelize.col('semestervalue.applicationCodeDesc'), 'LIKE', `%${semesterVal}%`) : undefined;
        let section = sectionVal ? sequelize.where(sequelize.col('sectionvalue.applicationCodeDesc'), 'LIKE', `%${sectionVal}%`) : undefined;
        let subjectCode = subjectCodeVal ? sequelize.where(sequelize.col('subjectCodevalue.applicationCodeDesc'), 'LIKE', `%${subjectCodeVal}%`) : undefined;
        academicYear = academicYear ? sequelize.where(sequelize.col('lms_department_course_link.academicYear'), 'LIKE', `%${academicYear}%`) : undefined;
        let departmentCode = departmentName ? sequelize.where(sequelize.col('departmentvalue.departmentName'), 'LIKE', `%${departmentName}%`) : undefined;
        let courseCode = courseVal ? sequelize.where(sequelize.col('courseCodevalue.applicationCodeDesc'), 'LIKE', `%${courseVal}%`) : undefined;


        fromDate = fromDate ? sequelize.where(
            sequelize.cast(sequelize.col('lms_department_course_link.fromDate'), 'DATE'),
            'LIKE',
            fromDate) : undefined
        toDate = toDate ? sequelize.where(
            sequelize.cast(sequelize.col('lms_department_course_link.toDate'), 'DATE'),
            'LIKE',
            toDate) : undefined


        // departmentCode = departmentCode ? { departmentCode } : undefined


        let list = await model.lms_department_course_link.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId },
                    departmentCode,
                    graduationType,
                    //     graduation,
                    academicYear,
                    subjectCode,
                    semester,
                    section,
                    courseCode,
                    year,
                    fromDate,
                    toDate
                ],

            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "graduationTypevalue",
                    required: false,
                    attributes: []
                },
                // {
                //     model: model.lms_application_codes,
                //     as: "graduationvalue",
                //     required: true,
                //     attributes: []
                // },
                {
                    model: model.lms_application_codes,
                    as: "courseCodevalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "yearvalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "semestervalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "sectionvalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "subjectCodevalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_department_master,
                    as: "departmentvalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "streamCodevalue",
                    required: false,
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("graduationTypevalue.applicationCodeDesc"), "graduationTypeVal"],
                    //  [sequelize.col("graduationvalue.applicationCodeDesc"), "graduationeVal"],
                    [sequelize.col("courseCodevalue.applicationCodeDesc"), "courseVal"],
                    [sequelize.col("yearvalue.applicationCodeDesc"), "yearVal"],
                    [sequelize.col("semestervalue.applicationCodeDesc"), "semesterVal"],
                    [sequelize.col("sectionvalue.applicationCodeDesc"), "sectionVal"],
                    [sequelize.col("subjectCodevalue.applicationCodeDesc"), "subjectCodeVal"],
                    [sequelize.col("departmentvalue.departmentName"), "departmentName"],
                    [sequelize.col("streamCodevalue.applicationCodeDesc"), "streamName"],
                    [sequelize.fn('DATE_FORMAT', sequelize.col("fromDate"), '%Y-%m-%d'), 'fromDate'],
                    [sequelize.fn('DATE_FORMAT', sequelize.col("toDate"), '%Y-%m-%d'), 'toDate']

                ]
            },
            order: [
                ["id", "DESC"]
            ]
        })

        return res.status(200).json({
            error: false,
            result: list
        })
    } catch (error) {
        next(error)
    }
}

exports.listByIdOfCourse = async (req, res, next) => {
    try {

        let { organizationId, institutionId, groupId, id } = req.body


        let list = await model.lms_department_course_link.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId },
                    { id }
                ]
            }
        })

        return res.status(200).json({
            error: false,
            result: list
        })
    } catch (error) {
        next(error)
    }
}



exports.detailsOfCourse = async (req, res, next) => {
    try {
        console.log("detailsOfCourse");
        let { organizationId, groupId, institutionId, graduationType, graduation, departmentCode, courseCode, academicYear, semester, section, streamCode, year } = req.body


        departmentCode = departmentCode ? { departmentCode } : undefined
        graduationType = graduationType ? { graduationType } : undefined
        graduation = graduation ? { graduation } : undefined
        courseCode = courseCode ? { courseCode } : undefined
        streamCode = streamCode ? { streamCode } : undefined
        academicYear = academicYear ? { academicYear } : undefined
        year = year ? { year } : undefined
        semester = semester ? { semester } : undefined
        section = section ? { section } : undefined

        let groupByCond;

        if (academicYear && graduationType && departmentCode && courseCode && streamCode && year && semester && section) {
            groupByCond = ["lms_department_course_link.subjectCode"];
        }

        else if (academicYear && graduationType && departmentCode && courseCode && streamCode && year && semester) {

            groupByCond = ["lms_department_course_link.section"];

        }
        else if (academicYear && graduationType && departmentCode && courseCode && streamCode && year) {

            groupByCond = ["lms_department_course_link.semester"];

        }
        else if (academicYear && graduationType && departmentCode && courseCode && streamCode) {

            groupByCond = ["lms_department_course_link.year"];

        }
        else if (academicYear && graduationType && departmentCode && courseCode) {

            groupByCond = ["lms_department_course_link.streamCode"];

        }
        else if (academicYear && graduationType && departmentCode) {

            groupByCond = ["lms_department_course_link.courseCode"];

        }
        else if (academicYear && graduationType) {

            groupByCond = ["lms_department_course_link.departmentCode"];

        }
        else if (academicYear) {

            groupByCond = ["lms_department_course_link.graduationType"];

        } else {

            groupByCond = ["lms_department_course_link.academicYear"];

        }


        let list = await model.lms_department_course_link.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    departmentCode,
                    graduationType,
                    academicYear,
                    streamCode,
                    courseCode,
                    year,
                    semester,
                    section
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "graduationTypevalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "graduationvalue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "courseCodevalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "yearvalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "semestervalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "sectionvalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "subjectCodevalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_department_master,
                    as: "departmentvalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "streamCodevalue",
                    where: {
                        codeId: "SCL"
                    },
                    required: false,
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("graduationTypevalue.applicationCodeDesc"), "graduationTypeVal"],
                    [sequelize.col("graduationvalue.applicationCodeDesc"), "graduationeVal"],
                    [sequelize.col("courseCodevalue.applicationCodeDesc"), "courseVal"],
                    [sequelize.col("yearvalue.applicationCodeDesc"), "yearVal"],
                    [sequelize.col("semestervalue.applicationCodeDesc"), "semesterVal"],
                    [sequelize.col("sectionvalue.applicationCodeDesc"), "sectionVal"],
                    [sequelize.col("departmentvalue.departmentName"), "departmentName"],
                    [sequelize.col("departmentvalue.departmentStatus"), "departmentStatus"],
                    [sequelize.col("subjectCodevalue.applicationCodeDesc"), "subjectName"],
                    [sequelize.col("streamCodevalue.applicationCodeDesc"), "streamName"]

                ]
            },
            //group: groupByCond,
            order: [
                ["id", "DESC"]
            ],
        })

        return res.status(200).json({
            error: false,
            result: list
        })

    } catch (error) {
        next(error)
    }
}

exports.syllabusSubjectDetails = async (req, res, next) => {
    console.log("exports.syllabusSubjectDetails - 2 ");
    try {
        let { organizationId, groupId, institutionId, year, isGeneral } = req.body;
        console.log(req.body)
        // Set year condition if year is provided
        year = year ? { year } : undefined;

        // Start building the base query options
        let queryOptions = {
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { isActive: 1 },
                    year
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "subjectCodevalue",
                    required: true,
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("subjectCodevalue.applicationCodeDesc"), "subjectName"]
                ]
            },
            order: [["id", "DESC"]],
            logging: console.log,
        };
        console.log("isGeneral", isGeneral);
        // If `isGeneral` is NOT 1 (meaning it's 0 or any other value), apply `GROUP BY` on "subjectCode"
        if (isGeneral !== 1 && isGeneral !== 2) {
            queryOptions.group = ["subjectCode"];
        }

        // Execute the query with the dynamically constructed options
        let list = await model.lms_syllabus_master.findAll(queryOptions);

        // Filter the results based on `isGeneral`
        const filteredResult = list.filter(item => {
            if (isGeneral == 1) {
                return item.year === "CLS0007"; // Include only records with year "CLS0007"
            } else if (isGeneral == 2) {
                return ["CLS0009", "CLS00010", "CLS00011", "CLS00012", "CLS00013", "CLS00014", "CLS00015", "CLS00016"].includes(item.year); // Include only these years
            } else {
                return !["CLS0007", "CLS0009", "CLS00010", "CLS00011", "CLS00012", "CLS00013", "CLS00014", "CLS00015", "CLS00016"].includes(item.year); // Exclude these years
            }
        });
        console.log("Filtered Result Length: ", filteredResult);
        // Return the filtered results as a response
        return res.status(200).json({
            error: false,
            result: filteredResult
        });

    } catch (error) {
        next(error);
    }
};

exports.syllabusDetails = async (req, res, next) => {
    try {
        console.log("syllabusDetails");
        let { organizationId, groupId, institutionId, graduationType, graduation, departmentCode, courseCode, academicYear, semester, section, streamCode, year } = req.body


        departmentCode = departmentCode ? { departmentCode } : undefined
        graduationType = graduationType ? { graduationType } : undefined
        graduation = graduation ? { graduation } : undefined
        courseCode = courseCode ? { courseCode } : undefined
        streamCode = streamCode ? { streamCode } : undefined
        academicYear = academicYear ? { academicYear } : undefined
        year = year ? { year } : undefined
        semester = semester ? { semester } : undefined
        section = section ? { section } : undefined

        let groupByCond;

        if (academicYear && graduationType && departmentCode && courseCode && streamCode && year && semester && section) {
            groupByCond = ["lms_syllabus_master.subjectCode"];
        }

        else if (academicYear && graduationType && departmentCode && courseCode && streamCode && year && semester) {

            groupByCond = ["lms_syllabus_master.section"];

        }
        else if (academicYear && graduationType && departmentCode && courseCode && streamCode && year) {

            groupByCond = ["lms_syllabus_master.semester"];

        }
        else if (academicYear && graduationType && departmentCode && courseCode && streamCode) {

            groupByCond = ["lms_syllabus_master.year"];

        }
        else if (academicYear && graduationType && departmentCode && courseCode) {

            groupByCond = ["lms_syllabus_master.streamCode"];

        }
        else if (academicYear && graduationType && departmentCode) {

            groupByCond = ["lms_syllabus_master.courseCode"];

        }
        else if (academicYear && graduationType) {

            groupByCond = ["lms_syllabus_master.departmentCode"];

        }
        else if (academicYear) {

            groupByCond = ["lms_syllabus_master.graduationType"];

        } else {

            groupByCond = ["lms_syllabus_master.academicYear"];

        }


        let list = await model.lms_syllabus_master.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    departmentCode,
                    graduationType,
                    academicYear,
                    streamCode,
                    courseCode,
                    year,
                    semester,
                    section
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "graduationTypevalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "courseCodevalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "yearvalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "semestervalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "sectionvalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "subjectCodevalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_department_master,
                    as: "departmentvalue",
                    required: true,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "streamCodeVal",
                    where: {
                        codeId: "SCL"
                    },
                    required: false,
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("graduationTypevalue.applicationCodeDesc"), "graduationTypeVal"],
                    [sequelize.col("courseCodevalue.applicationCodeDesc"), "courseVal"],
                    [sequelize.col("yearvalue.applicationCodeDesc"), "yearVal"],
                    [sequelize.col("semestervalue.applicationCodeDesc"), "semesterVal"],
                    [sequelize.col("sectionvalue.applicationCodeDesc"), "sectionVal"],
                    [sequelize.col("departmentvalue.departmentName"), "departmentName"],
                    [sequelize.col("subjectCodevalue.applicationCodeDesc"), "subjectName"],
                    [sequelize.col("streamCodeVal.applicationCodeDesc"), "streamName"]

                ]
            },
            group: groupByCond,
            order: [
                ["id", "DESC"]
            ],
        })

        return res.status(200).json({
            error: false,
            result: list
        })

    } catch (error) {
        next(error)
    }
}

exports.updateVideoStream = async (req, res, next) => {
    const videoPath = req.body.videoPathStream;
    const videoStat = fs.statSync(videoPath);
    const fileSize = videoStat.size;
    const range = req.headers.range;

    if (range) {
        const parts = range.replace(/bytes=/, "").split("-");
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

        if (start >= fileSize) {
            res.status(416).send('Requested range not satisfiable\n' + start + ' >= ' + fileSize);
            return;
        }

        const chunksize = (end - start) + 1;
        const file = fs.createReadStream(videoPath, { start, end });
        const head = {
            'Content-Range': `bytes ${start}-${end}/${fileSize}`,
            'Accept-Ranges': 'bytes',
            'Content-Length': chunksize,
            'Content-Type': 'video/mp4',
        };

        res.writeHead(206, head);
        file.pipe(res);
    } else {
        const head = {
            'Content-Length': fileSize,
            'Content-Type': 'video/mp4',
        };
        res.writeHead(200, head);
        fs.createReadStream(videoPath).pipe(res);
    }
};


exports.updateVideoStream_new = (req, res) => {
    try {
        // const key = fs.readFileSync('key.bin');
        //const { path, key, folderName ,filePath} = req.body;
        const videoPath = decodeURIComponent(req.query.path);
        const folderName = decodeURIComponent(req.query.folderName);
        const filePath = decodeURIComponent(req.query.filePath);
        console.log(folderName + " filePath " + filePath);
        // const indexData = JSON.parse(fs.readFileSync('c:\\ChunkIndex.index.json', 'utf-8'));
        // const Encykey = Buffer.from(fs.readFileSync('c:\\key.bin', 'utf-8'),'hex');
        // fs.writeFileSync("c:\\" + filePath + ".index.json", encrypt_index_file, 'utf-8');
        // fs.writeFileSync("c:\\" + filePath + ".bin", encrypt_bin_file);
        // const indexData = JSON.parse(fs.readFileSync("d:\\lms-content\\"+folderName+"\\" + filePath + ".index.json", 'utf-8'));
        // const Encykey = Buffer.from(fs.readFileSync("d:\\lms-content\\"+folderName+"\\" + filePath + ".bin", 'utf-8'), 'hex');
        const indexData = JSON.parse(fs.readFileSync("d:\\lms-content\\temp\\" + filePath + ".index.json", 'utf-8'));
        const Encykey = Buffer.from(fs.readFileSync("d:\\lms-content\\temp\\" + filePath + ".bin", 'utf-8'), 'hex');

        console.log("updateVideoStream_new " + Encykey.length);
        console.log(req.headers);
        console.log("videoPath new " + videoPath);
        console.log("range " + req.headers.range);
        //const Encykey = Buffer.from(req.query.key, 'hex');
        //        const key = Buffer.from(keyHex, 'hex'); // ✅ converts to 32-byte Buffer

        console.log("key " + Encykey);
        //const indexData = JSON.parse(req.query.index);
        console.log("indexdata " + indexData);

        if (!fs.existsSync(videoPath)) {
            return res.status(404).send('Video file not found');
        }
        let range = req.headers.range;

        //const indexData = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));
        const { totalOriginalSize, chunkSize, chunks } = indexData; // ✅ includes chunkSize
        //console.log(indexData);
        console.log("chunkSize  " + chunkSize);
        console.log("totalOriginalSize " + totalOriginalSize);
        //console.log("chunks " + chunks);

        const [startStr, endStr] = range.replace(/bytes=/, '').split('-');
        const start = parseInt(startStr, 10);
        const end = endStr ? parseInt(endStr, 10) : Math.min(start + chunkSize - 1, totalOriginalSize - 1);

        // Determine which chunk contains the requested byte
        const chunkIndex = Math.floor(start / chunkSize);
        console.log("chunkIndex " + chunkIndex);
        const chunkMeta = chunks[chunkIndex];

        console.log("chunkMeta " + chunkMeta);
        if (!chunkMeta) {
            return res.status(416).send('Invalid chunk index');
        }

        const iv = Buffer.from(chunkMeta.iv, 'hex');
        const fd = fs.openSync(videoPath, 'r');

        const encryptedBuffer = Buffer.alloc(chunkMeta.encryptedSize);
        fs.readSync(fd, encryptedBuffer, 0, chunkMeta.encryptedSize, chunkMeta.start + 16); // skip IV
        fs.closeSync(fd);

        const decipher = crypto.createDecipheriv('aes-256-cbc', Encykey, iv);
        const decrypted = Buffer.concat([
            decipher.update(encryptedBuffer),
            decipher.final()
        ]);

        const chunkStart = chunkIndex * chunkSize;
        const offsetInChunk = start - chunkStart;
        const chunkEndInBytes = end - chunkStart + 1;
        const slicedChunk = decrypted.slice(offsetInChunk, chunkEndInBytes);

        res.writeHead(206, {
            'Content-Range': `bytes ${start}-${end}/${totalOriginalSize}`,
            'Accept-Ranges': 'bytes',
            'Content-Length': slicedChunk.length,
            'Content-Type': 'video/mp4',
            'Access-Control-Allow-Origin': '*'
        });

        res.end(slicedChunk);

    } catch (err) {
        console.log(err);
    }

    // const stat = fs.statSync(videoPath);
    // const fileSize = stat.size;
    // const range = req.headers.range;
    // console.log("range xx " + range);
    // if (!range) {
    //     const head = {
    //         'Content-Length': fileSize,
    //         'Content-Type': 'video/mp4',
    //     };
    //     res.writeHead(200, head);
    //     fs.createReadStream(videoPath).pipe(res);
    //     return;
    // }
    // const parts = range.replace(/bytes=/, "").split("-");
    // const start = parseInt(parts[0], 10);
    // const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

    // if (start >= fileSize) {
    //     res.status(416).send('Requested range not satisfiable');
    //     return;
    // }

    // const chunkSize = (end - start) + 1;
    // const file = fs.createReadStream(videoPath, { start, end });
    // const head = {
    //     'Content-Range': `bytes ${start}-${end}/${fileSize}`,
    //     'Accept-Ranges': 'bytes',
    //     'Content-Length': chunkSize,
    //     'Content-Type': 'video/mp4',
    // };

    // res.writeHead(206, head);
    // file.pipe(res);
};



exports.updateImageView = async (req, res, next) => {
    const filenames = req.body.filename;
    const imagesDir = req.body.imagesDir;
    if (!filenames || !Array.isArray(filenames)) {
        return res.status(400).send('Filenames array is required');
    }
    const readFilesPromises = filenames.map((filename) => {
        return new Promise((resolve, reject) => {
            const filePath = path.join(imagesDir, filename);
            fs.access(filePath, fs.constants.F_OK, (err) => {
                if (err) {
                    return reject({ filename, error: 'File not found' });
                }
                fs.readFile(filePath, (err, data) => {
                    if (err) {
                        return reject({ filename, error: 'Error reading file' });
                    }
                    const base64Image = Buffer.from(data).toString('base64');
                    resolve({ filename, image: base64Image });
                });
            });
        });
    });
    try {
        const imageResults = await Promise.allSettled(readFilesPromises);
        const formattedResults = imageResults.map((result) => {
            if (result.status === 'fulfilled') {
                return { image: result.value.image };
            } else {
                return { filename: result.reason.filename, error: true, message: result.reason.error };
            }
        });
        res.status(200).json({
            error: false,
            message: "Images Fetched Successfully",
            result: formattedResults
        });
    } catch (error) {
        res.status(500).send('Error processing files');
    }
};
const app = express();


const corsOptions = {
    origin: 'http://localhost:4200', // Replace with your Angular app's URL
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization']
};


// Middleware to enable CORS
app.use(cors(corsOptions));

// Middleware to handle preflight requests
app.options('*', cors(corsOptions));

exports.updatePdfView = async (req, res, next) => {
    const filename = req.body.filename;
    const PdfDir = req.body.PdfDir;

    if (!filename) {
        return res.status(400).send('Filename is required');
    }

    const filePath = path.join(PdfDir, filename);

    fs.access(filePath, fs.constants.F_OK, (err) => {
        if (err) {
            return res.status(404).send('File not found');
        }

        res.sendFile(filePath);
    });
}

exports.updatePdfViewInLocal = async (req, res, next) => {
    try {
        const fileObj = JSON.parse(req.body.fileObj)

        const uploadedFilePath = path.join(uploadDir, req.file.originalname);
        const videoPath = uploadedFilePath;
        const encryptedFilePath = path.join(`${envConfig.FILE_STORAGE}`, `${folderCode}`, `${req.file.originalname}`);
        const filePath = path.join(`${envConfig.FILE_STORAGE}`, `${folderCode}`, `${req.file.originalname}`);
        fs.renameSync(videoPath, filePath);
    }
    catch {
        next(error)
    }
}


