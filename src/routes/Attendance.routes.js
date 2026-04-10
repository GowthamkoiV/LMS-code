const attendanceController = require('../controllers/Attendance.controller')

const router = require('express').Router()

router.post('/sync-attendance', attendanceController.syncAttendanceAPI)

router.post('/fetch-processed-attendance', attendanceController.AttendanceProcess)

module.exports = router