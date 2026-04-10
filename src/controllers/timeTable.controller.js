"use strict";
const httpStatus = require('http-status');
const model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service');
const { systemCodes } = require('../validation/systemCode.validation');
const { getRemoteAddres } = require('../services/utilsServices')
const sendErrorMessageAndLogIt = require('../services/errorMessageLogging.service');
const zeros = require('../services/noOfZero');
const { deprecationHandler } = require('moment');
const moment = require("moment");


module.exports.createTimeTable = async (req, res, next) => {
    const transaction = await sequelizeTransaction()

    let terminalId;
    await getRemoteAddres(req).then(function (res) {
        terminalId = res
    });

    const currentDate = moment().format("YYYY-MM-DD")
    try {
        let {
            organizationId, groupId, institutionId, timetableCode, academicYear, departmentCode, courseCode, year, semester, section, userId, formCode,
            fromDate, toDate, duration, numberofPeriods, startTime, numberofBreaks, graduationType, children, streamCode
        } = req.body

        let FromDate = moment(fromDate).format('YYYY-MM-DD')

        let findLatestId = await model.lms_timetable_header.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId }
                ]
            },
            order: [
                ["id", "DESC"]
            ],
            attributes: ["id"],
            transaction
        })

        let latestId = findLatestId?.id ? findLatestId?.id + 1 : 1

        const noOfZero = zeros(latestId, 4);

        timetableCode = `TT${noOfZero}${latestId}`;


        let find = await model.lms_timetable_header.findOne({
            where: {
                [Op.and]: [
                    { academicYear },
                    { graduationType },
                    { departmentCode },
                    { courseCode },
                    { streamCode },
                    { year },
                    { semester },
                    { section },
                    // {
                    //     [Op.or]: [

                    //         sequelize.where(
                    //             sequelize.col('lms_timetable_header.toDate'),
                    //             'IS',
                    //             null
                    //         ),
                    //         sequelize.where(
                    //             sequelize.col('lms_timetable_header.toDate'),
                    //             '<',
                    //             FromDate
                    //         ),

                    //     ]
                    // },
                ]
            },
            raw: true,
            order:[
              ["id","DESC"]
            ]
        })

        if (find) {

            let ToDate=moment(find?.toDate).format('YYYY-MM-DD')
            if(find.toDate == null){

                return res.status(200).json({
                    error: true,
                    message: "Time table already exist !"
                })
            }else if(FromDate < ToDate){

                return res.status(200).json({
                    error: true,
                    message: "Time table already exist !"
                })
            }

        }

        let createData
        createData = await model.lms_timetable_header.create({
            organizationId,
            groupId,
            institutionId,
            academicYear,
            graduationType,
            timetableCode,
            departmentCode,
            courseCode,
            streamCode,
            year,
            semester,
            section,
            fromDate,
            toDate,
            duration,
            numberofPeriods,
            numberofBreaks,
            startTime,
            userId,
            terminalId,
            formCode,
        }, {
            transaction
        })
        for (let i = 0; i < children.length; i++) {
            createData = await model.lms_timetable_detail.create({
                organizationId,
                institutionId,
                groupId,
                timetableCode,
                day: children[i].day,
                subjectCode: children[i].subjectCode,
                serialNumber: i + 1,
                period: children[i].period,
                fromTime: children[i].fromTime,
                toTime: children[i].toTime,
                tutorCode: children[i].tutorCode,
                userId,
                terminalId,
                formCode,
            },
                {
                    transaction
                }
            )
        }
        await transaction.commit();
        return res.status(200).json({
            error: false,
            result: createData,
            message: "Created Successfully"
        });
    }

    catch (error) {
        await transaction.rollback()
        next(error)
    }
}


exports.listOfTimeTable = async (req, res, next) => {
    try {
        let { organizationId, institutionId, groupId, departmentName, graduationTypeName, streamName, yearDesc, semesterName, fromDate, toDate, sectionName, courseName, columns } = req.body;

        let searchObject = {};
        columns?.forEach((columnItem) => {
            if (columnItem?.searchable && columnItem?.search?.value) {
                Object.assign(searchObject, { [columnItem?.data]: columnItem?.search?.value });
            }
        })

        yearDesc = searchObject?.yearDesc ? searchObject?.yearDesc : yearDesc;
        semesterName = searchObject?.semesterName ? searchObject?.semesterName : semesterName;
        sectionName = searchObject?.sectionName ? searchObject?.sectionName : sectionName
        courseName = searchObject?.courseName ? searchObject?.courseName : courseName;
        departmentName = searchObject?.departmentName ? searchObject?.departmentName : departmentName;
        graduationTypeName = searchObject?.graduationTypeName ? searchObject?.graduationTypeName : graduationTypeName;
        streamName = searchObject?.streamName ? searchObject?.streamName : streamName;
        fromDate = searchObject?.fromDate ? searchObject?.fromDate : undefined;
        toDate = searchObject?.toDate ? searchObject?.toDate : undefined;



        let year = yearDesc ? sequelize.where(sequelize.col('getYear.applicationCodeDesc'), 'LIKE', `%${yearDesc}%`) : undefined;
        let semester = semesterName ? sequelize.where(sequelize.col('getSemester.applicationCodeDesc'), 'LIKE', `%${semesterName}%`) : undefined;
        let section = sectionName ? sequelize.where(sequelize.col('getSection.applicationCodeDesc'), 'LIKE', `%${sectionName}%`) : undefined;
        let courseCode = courseName ? sequelize.where(sequelize.col('getCorse.applicationCodeDesc'), 'LIKE', `%${courseName}%`) : undefined;
        let departmentCode = departmentName ? sequelize.where(sequelize.col('getDepartment.departmentName'), 'LIKE', `%${departmentName}%`) : undefined;
        let graduationType = graduationTypeName ? sequelize.where(sequelize.col('getGraduation.graduationTypeName'), 'LIKE', `%${graduationTypeName}%`) : undefined;
        let streamCode = streamName ? sequelize.where(sequelize.col('getStream.streamName'), 'LIKE', `%${streamName}%`) : undefined;

        fromDate = fromDate ? sequelize.where(
            sequelize.cast(sequelize.col('lms_timetable_header.fromDate'), 'DATE'),
            'LIKE',
            fromDate) : undefined
        toDate = toDate ? sequelize.where(
            sequelize.cast(sequelize.col('lms_timetable_header.toDate'), 'DATE'),
            'LIKE',
            toDate) : undefined

        let TimeTableList = await model.lms_timetable_header.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId },
                    departmentCode,
                    streamCode,
                    graduationType,
                    year,
                    section,
                    semester,
                    courseCode,
                    fromDate,
                    toDate,
                    { isActive: 1 }
                ]
            },
            include: [

                {
                    model: model.lms_department_master,
                    as: 'getDepartment',
                    attributes: [],
                },
                {
                    model: model.lms_application_codes,
                    as: 'getCorse',
                    attributes: [],
                },
                {
                    model: model.lms_application_codes,
                    as: 'getGraduation',
                    attributes: [],
                },
                {
                    model: model.lms_application_codes,
                    as: 'getStream',
                    attributes: [],
                },
                {
                    model: model.lms_application_codes,
                    as: 'getYear',
                    attributes: [],
                },
                {
                    model: model.lms_application_codes,
                    as: 'getSemester',
                    attributes: [],
                },
                {
                    model: model.lms_application_codes,
                    as: 'getSection',
                    attributes: [],
                },


            ],
            attributes: {
                include: [
                    [sequelize.col("getDepartment.departmentName"), "departmentName"],
                    [sequelize.col("getGraduation.applicationCodeDesc"), "graduationTypeName"],
                    [sequelize.col("getStream.applicationCodeDesc"), "streamName"],
                    [sequelize.col("getCorse.applicationCodeDesc"), "courseName"],
                    [sequelize.col("getYear.applicationCodeDesc"), "yearDesc"],
                    [sequelize.col("getSemester.applicationCodeDesc"), "semesterName"],
                    [sequelize.col("getSection.applicationCodeDesc"), "sectionName"],
                    [sequelize.fn('DATE_FORMAT', sequelize.col("fromDate"), '%Y-%m-%d'), 'fromDate'],
                    [sequelize.fn('DATE_FORMAT', sequelize.col("toDate"), '%Y-%m-%d'), 'toDate']

                ]
            },
            order: [
                ['id', 'DESC']
            ],
        });



        return res.status(200).json({
            error: false,
            message: 'Successfully found listOfTimeTable',
            result: TimeTableList
        });
    } catch (error) {
        next(error);
    }
};




exports.getTimeTable = async (req, res, next) => {
    const transaction = await sequelizeTransaction();
    try {
        let { organizationId, institutionId, groupId, id, timetableCode } = req.body;
        let timeTableHeader, timeTableDetail;

        timeTableHeader = await model.lms_timetable_header.findOne({
            where: {
                [Op.and]: [
                    { timetableCode },
                    { organizationId },
                    { institutionId },
                    { groupId },
                    { isActive: 1 }
                ]
            },
            raw: true,
            transaction,
        });

        timeTableDetail = await model.lms_timetable_detail.findAll({
            where: {
                [Op.and]: [
                    { timetableCode: timeTableHeader.timetableCode },
                    { organizationId },
                    { institutionId },
                    { groupId },
                    { isActive: 1 }
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "getSubjectDesc",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_emp_master,
                    as: "getTutorDetails",
                    required: false,
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("getSubjectDesc.applicationCodeDesc"), "subjectName"],
                    [sequelize.col("getTutorDetails.displayName"), "tutorName"]
                ]
            },
            order: [
                ['id', 'ASC']
            ],
            raw: true,
            transaction,
        });

        timeTableHeader.timeTableDetail = timeTableDetail

        await transaction.commit();

        return res.status(200).json({
            error: false,
            message: "Successfully fetching time table details",
            type: "success",
            result: timeTableHeader
            // timeTable: {
            //     header: timeTableHeader,
            //     detail: timeTableDetail
            // }
        });
    } catch (error) {
        await transaction.rollback();
        next(error);
    }
};

exports.updateTimeTable = async (req, res, next) => {
    const transaction = await sequelizeTransaction();

    let terminalId;
    await getRemoteAddres(req).then(function (res) {
        terminalId = res
    });

    try {
        let {
            id,
            organizationId,
            groupId,
            institutionId,
            timetableCode,
            academicYear,
            departmentCode,
            courseCode,
            streamCode,
            year,
            semester,
            section,
            userId,
            formCode,
            graduationType,
            children,
            fromDate, toDate, duration, numberofPeriods, startTime, numberofBreaks,
        } = req.body;

        let updateHeader;

        updateHeader = await model.lms_timetable_header.update({
            academicYear,
            graduationType,
            departmentCode,
            courseCode,
            streamCode,
            year,
            semester,
            section,
            userId,
            formCode,
            fromDate,
            toDate,
            duration,
            numberofPeriods,
            startTime,
            numberofBreaks,
        },
            {
                where: {
                    [Op.and]: [
                        { organizationId },
                        { groupId },
                        { institutionId },
                        { id },
                        { timetableCode }
                    ]
                },
                transaction
            });


        let findPreviousRecord = []

        for (let i = 0; i < children.length; i++) {
            let child = children[i]

            if (child.id) {



                findPreviousRecord = await model.lms_timetable_detail.findAll({
                    where: {
                        [Op.and]: [

                            { organizationId },
                            { groupId },
                            { institutionId },
                            { id: child.id },
                            { timetableCode },
                            { serialNumber: child.serialNumber }
                        ]
                    },
                    transaction
                })


                updateHeader = await model.lms_timetable_detail.update({
                    timetableCode: timetableCode,
                    day: child.day,
                    subjectCode: child.subjectCode,
                    period: child.period,
                    fromTime: child.fromTime,
                    toTime: child.toTime,
                    tutorCode: child.tutorCode,
                    userId,
                    formCode,
                },
                    {
                        where: {
                            [Op.and]: [
                                { organizationId },
                                { groupId },
                                { institutionId },
                                { id: child.id },
                                { timetableCode },
                                { serialNumber: child.serialNumber }
                            ]
                        },
                        transaction
                    });

                for (let j = 0; j < findPreviousRecord.length; j++) {


                    let find = await model.lms_timetable_detail_log.findOne({
                        where: {
                            [Op.and]: [
                                { timeTableCode: findPreviousRecord[j].timetableCode },
                                { serialNumber: findPreviousRecord[j].serialNumber }
                            ]
                        },
                        attributes: [
                            "logId"
                        ],
                        order: [
                            ["logId", "DESC"]
                        ],
                        raw: true
                    })

                    let latestId = find?.logId ? find?.logId + 1 : 1

                    let createLog = await model.lms_timetable_detail_log.create({
                        organizationId: findPreviousRecord[j].organizationId,
                        groupId: findPreviousRecord[j].groupId,
                        institutionId: findPreviousRecord[j].institutionId,
                        timetableCode: findPreviousRecord[j].timetableCode,
                        day: findPreviousRecord[j].day,
                        subjectCode: findPreviousRecord[j].subjectCode,
                        tutorCode: findPreviousRecord[j].tutorCode,
                        serialNumber: findPreviousRecord[j].serialNumber,
                        period: findPreviousRecord[j].period,
                        fromTime: findPreviousRecord[j].fromTime,
                        toTime: findPreviousRecord[j].toTime,
                        userId: findPreviousRecord[j].userId,
                        terminalId,
                        logId: latestId,
                        formCode: findPreviousRecord[j].formCode,
                        terminalId
                    },
                        { transaction })
                }
            } else {


                let findSerialNumber = await model.lms_timetable_detail.findOne({
                    where: {
                        [Op.and]: [
                            { timetableCode: timetableCode }
                        ]
                    },
                    raw: true,
                    order: [
                        ["id", "DESC"]
                    ],
                    attributes: ["serialNumber"]
                })

                let serialNumber = findSerialNumber?.serialNumber ? findSerialNumber?.serialNumber + 1 : 1

                updateHeader = await model.lms_timetable_detail.create({
                    organizationId,
                    groupId,
                    institutionId,
                    timetableCode: timetableCode,
                    serialNumber,
                    day: child.day,
                    subjectCode: child.subjectCode,
                    period: child.period,
                    fromTime: child.fromTime,
                    toTime: child.toTime,
                    isExtraPeriod: child.isExtraPeriod,
                    tutorCode: child.tutorCode,
                    userId,
                    formCode,
                    terminalId
                })

            }
        }


        await transaction.commit();

        return res.status(200).json({
            error: false,
            message: "Updated TimeTable",
            result: updateHeader
        });
    } catch (error) {
        await transaction.rollback();
        // console.log(error)
        next(error);
    }
};

