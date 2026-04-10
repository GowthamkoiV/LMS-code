const express = require('express');
const router = express.Router();
const userController = require("../controllers/userCreation.controller");
const attendance=require('../controllers/studentAttendance.controller')

router
    .post('/create-user', userController.createUser)
    .post('/user-list',userController.listUser)
    .post('/user-listbyId',userController.userListbyId)

    .post('/student-columns',userController.studentProfileColumns)
    .post('/student-profile-upload',userController.studentProfileBulkUpload)
    .post('/student-profile-update',userController.updateStudentProfile)
    .post('/students-list',userController.studentProfileDetails)
    .post('/student-listbyId',userController.studentListbyId)
    .post('/unlink-course',userController.inActiveCourseForStudentAndTutor)
    .post('/create-course-detail',userController.createCourse)
    .post('/update-course-detail',userController.updateCourse)
    .post('/list-course-detail',userController.listOfCourse)
    //user login
    .post('/user-login',userController.userLogin)
    .post('/otp-login',userController.otpLogin)
    .post('/reset-password',userController.resetPassword)
    .post('/forgot-password',userController.forgotPassword)
    .post('/validate-otp',userController.matchTheUserOtp)
    .post("/students-list-details",attendance.getStudentAttendance)

module.exports = router