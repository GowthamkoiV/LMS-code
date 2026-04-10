const express = require('express');
const router = express.Router();
const lmsSubjectMaster = require("../controllers/subjectMaster.controller");

router.post("/create-Lms-Subject-Master", lmsSubjectMaster.createLmsSubjectMaster);

router.post("/list-Of-Lms-Subject-Master", lmsSubjectMaster.listOfLmsSubjectMaster);
router.post("/update-Subject-Master", lmsSubjectMaster.updateSubjectMaster);
router.post("/get-Subject-Master", lmsSubjectMaster.getSubjectMaster);

module.exports=router;