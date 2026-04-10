const express = require('express');
const router = express.Router();
const studentExam = require("../controllers/studentExam.controller");

router.post("/create-student-exam-result", studentExam.createStudentResult);
router.post("/list-student-exam-result", studentExam.listOfStudentResult);
router.post("/get-student-exam-result", studentExam.getbyIdResult);


module.exports=router;