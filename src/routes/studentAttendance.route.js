const express = require('express');
const router = express.Router();
const attendance = require("../controllers/studentAttendance.controller");

router
     .post('/sync-biometric-attendance-data',attendance.syncBiometricData)

     .post("/students-list-details",attendance.getStudentAttendance)



module.exports=router     