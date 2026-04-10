const { Op } = require('sequelize')
const model = require('../models/index')
const { sequelizeTransaction, bioMetricTransaction } = require('./sequelizeTransaction.service')
const sequelize = require('../models/index').sequelize

const syncAttendanceToRdb = async (fromDate, toDate) => {
    let bioDbConnetion
    let transaction = await sequelizeTransaction()
    try {

        bioDbConnetion = await bioMetricTransaction()

        if (!bioDbConnetion || bioDbConnetion?.error) {
            throw new Error(`Unable to connect BIO-METRIC DB - ${bioDbConnetion}`)
        }

        let lastProccedId = await model.AttendanceLogs.findOne({
            order: [["AttendanceLogId", "DESC"]],
            attributes: ["AttendanceLogId"],
            raw: true,
            transaction: transaction
        })

        lastProccedId = lastProccedId ? lastProccedId.AttendanceLogId : 0

        let fetchPunchData = await bioDbConnetion.query(`
        SELECT * FROM AttendanceLogs 
        WHERE CAST(AttendanceDate AS DATE) BETWEEN '${fromDate}' AND '${toDate}'
    `);

        if (fetchPunchData?.recordset) {

            fetchPunchData = fetchPunchData.recordset

        } else (
            fetchPunchData = fetchPunchData[0]
        )

        if (!fetchPunchData.length) {
            return { error: true, message: `No New Punch records found!!` }
        }

        const insertAttendance = await model.AttendanceLogs.bulkCreate(fetchPunchData, {
            updateOnDuplicate:["PunchRecords"],
            transaction: transaction
        })

        if (!insertAttendance?.length) {
            throw new Error(`Having trouble to sync Attendance!! - ${JSON.stringify(insertAttendance)}`)
        }

        await transaction.commit();
        await bioDbConnetion.close();
        return insertAttendance

    } catch (error) {
        // console.log(error)
        await transaction.rollback();
        await bioDbConnetion?.close();
        throw new Error(error)
    }
}


module.exports = { syncAttendanceToRdb }