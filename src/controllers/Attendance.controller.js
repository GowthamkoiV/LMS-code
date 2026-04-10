const { Calculate_Day_Wise_Multiple_Punch_timing,Calculate_Day_Wise_Multiple_Punch_timing2,Calculate_Day_Wise_Multiple_Punch_timing3 } = require("../services/calculate_attendance_timings")
const model = require('../models/index')
const sequelize = require('../models/index').sequelize
const { Op } = require('sequelize')
const { syncAttendanceToRdb } = require("../services/attendance_sync")

// Sync the attendace DATA.
exports.syncAttendanceAPI = async (req, res) => {
    try {
        const { userId, fromDate,toDate } = req.body
        const result = await syncAttendanceToRdb(fromDate,toDate)

        if (result.error) {
            return res.status(200).json({ error: true, message: result.message, result: result })

            throw new Error(result.message)
        }

        return res.status(200).json({ error: false, message: "Attendance synchronization successful", result: result })
    } catch (error) {
        return res.status(200).json({ error: true, message: error.toString() })
    }
}

// Attendance Process API.
exports.AttendanceProcess = async (req, res) => {
    try {
        let { stdRegnId, FromDate, ToDate,month } = req.body

        stdRegnId = stdRegnId ? { stdRegnId } : undefined

        let findStudnet = await model.lms_emp_master.findAll({
            where: {
                [Op.and]: [
                    stdRegnId,
                    { isActive: 1 },
                    { isDeleted: 0 }
                ]
            },
            include: [
                {
                    model: model.lms_student_subject_link,
                    as: "getSubjectList",
                    attributes: [],
                    where: {
                        isActive: 1,
                        isDeleted: 0
                    },
                    include: [
                        {
                            model: model.lms_timetable_header,
                            as: "getSectionTimeTable",
                            where: {
                                [Op.and]: [
                                    sequelize.where(
                                        sequelize.col('getSubjectList.departmentCode'),
                                        "=",
                                        sequelize.col('getSubjectList.getSectionTimeTable.departmentCode'),
                                    ),
                                    sequelize.where(
                                        sequelize.col('getSubjectList.academicYear'),
                                        "=",
                                        sequelize.col('getSubjectList.getSectionTimeTable.academicYear'),
                                    ),
                                    sequelize.where(
                                        sequelize.col('getSubjectList.graduationType'),
                                        "=",
                                        sequelize.col('getSubjectList.getSectionTimeTable.graduationType'),
                                    ),
                                    sequelize.where(
                                        sequelize.col('getSubjectList.courseCode'),
                                        "=",
                                        sequelize.col('getSubjectList.getSectionTimeTable.courseCode'),
                                    ),
                                    sequelize.where(
                                        sequelize.col('getSubjectList.streamCode'),
                                        "=",
                                        sequelize.col('getSubjectList.getSectionTimeTable.streamCode'),
                                    ),
                                    sequelize.where(
                                        sequelize.col('getSubjectList.year'),
                                        "=",
                                        sequelize.col('getSubjectList.getSectionTimeTable.year'),
                                    ),
                                    sequelize.where(
                                        sequelize.col('getSubjectList.semester'),
                                        "=",
                                        sequelize.col('getSubjectList.getSectionTimeTable.semester'),
                                    ),
                                    { isActive: 1 },
                                    { isDeleted: 0 },
                                ]
                            },
                            attributes: []
                        }
                    ]
                },
            ],
            attributes: [
                'emailId', 'employeeId', 'employeeCode', 'biometricCode', 'displayName',
                [sequelize.col('getSubjectList.departmentCode'), 'departmentCode'],
                [sequelize.col('getSubjectList.courseCode'), 'courseCode'],
                [sequelize.col('getSubjectList.year'), 'year'],
                [sequelize.col('getSubjectList.semester'), 'semester'],
                [sequelize.col('getSubjectList.section'), 'section'],
                [sequelize.col('getSubjectList.studentId'), 'studentId'],
                [sequelize.col('getSubjectList.getSectionTimeTable.timetableCode'), 'timetableCode'],
            ]
        })

        findStudnet = JSON.parse(JSON.stringify(findStudnet))

        // console.log(findStudnet,"findStudnet")

        // console.log(findStudnet)

        if (!findStudnet.length) {
            throw new Error(`No data found - '${findStudnet}'`)
        }

        const personData = []

        for (const sd of findStudnet) {
            personData.push({
                empCode: sd.employeeCode,
                studentId: sd.studentId,
                Name: sd.displayName,
                personBioCode: sd.biometricCode,
                timetableCode: sd.timetableCode,
                // ListOfPunches: findAttendance,
            })
        }


        const result = await Calculate_Day_Wise_Multiple_Punch_timing3(personData, {
            FromDate, //: '2023-12-19',
            ToDate, //: '2023-12-25',
            month
        })

        return res.status(200).json({ error: false, message: "success", result: result })
    } catch (error) {
        //  console.log(error);
        return res.status(200).json({ error: true, message: error.toString() })
    }
}