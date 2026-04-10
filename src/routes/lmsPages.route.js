const express = require('express');
const router = express.Router();
const lmsPages = require("../controllers/lmsPages.controller");

router.post("/create-Lms-Pages", lmsPages.createLmsPages);

router.post("/list-Of-Lms-Pages", lmsPages.listOfLmsPages);
router.post("/get-Pages", lmsPages.getPages);
router.post("/update-Pages", lmsPages.updatePages);

module.exports=router;