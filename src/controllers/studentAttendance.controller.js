const model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');
const { sequelizeTransaction, bioMetricTransaction} = require('../services/sequelizeTransaction.service');
const { result } = require('@hapi/joi/lib/base');


exports.syncBiometricData = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    const bioTransaction = await bioMetricTransaction()
    try {


        let lastProccedId = await model.lms_attendance_logs.findOne({
            order: [["attendanceLogId", "DESC"]],
            attributes: ["attendanceLogId"],
            raw: true,
            transaction
        })

        lastProccedId = lastProccedId ? lastProccedId.attendanceLogId : undefined

        await model.lms_attendance_logs.removeAttribute("id")
        await model.lms_attendance_logs.removeAttribute("updatedAt")
        await model.lms_attendance_logs.removeAttribute("createdAt")
        await model.lms_attendance_logs.removeAttribute("isActive")
        await model.lms_attendance_logs.removeAttribute("isDeleted")

        const fetchPunchData = await model.AttendanceLogs.findAll({

            where: {
                [Op.and]: [
                    { AttendanceLogId: { [Op.gt]: lastProccedId } }
                ]
            },
            transaction: bioTransaction,
            raw: true,
        })

        if (!fetchPunchData) {
            return false
        }

        const insertAttendance = await model.lms_attendance_logs.bulkCreate(fetchPunchData, {
            transaction
        })


        await fnCommit(transaction, bioTransaction)
        return res.status(200).json({ error: false, message: "Successfuly data imported", result })

    } catch (error) {
        await fnRollback(transaction, bioTransaction)
        next(error)
    }
}


exports.getStudentAttendance = async (req, res, next) => {
    try {

        const { organizationId, groupId, institutionId, departmentCode, courseCode,
            year, semester, section, subjectCode, academicYear, graduationType } = req.body


        let findStudents = (await model.lms_student_subject_link.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { graduationType },
                    { academicYear },
                    { departmentCode },
                    { courseCode },
                    { year },
                    { semester },
                    { section },
                    { subjectCode }

                ]
            },
            attributes: ["studentId"]
        }))?.map((rowItem) => rowItem?.studentId);

        // console.log(findStudents)

        let findIdsOfStudents = await model.lms_emp_master.findAll({
            where: {
                stdRegnId: {
                    [Op.in]: findStudents
                }
            },
            attributes: ["id", "emailId", "mobileNumber", "employeeCode", "stdRegnId", "displayName"]
        })


        // let findBiometricPunch = await model.lms_attendance_logs.findAll({
        //     where: {
        //         studentId: {
        //             [Op.in]: findIdsOfStudents
        //         }
        //     }
        // })


        return res.status(200).json({
            error: false,
            result: findIdsOfStudents,
            count:findIdsOfStudents.length
        })

    } catch (error) {
        next(error)
    }
}



exports.attendance = async (req, res, next) => {
    try {



    } catch (error) {

    }
}