const express = require('express');
const router = express.Router();
const lmsBranchStatutory = require("../controllers/branchStatutory.controller");

router.post("/create-Lms-Branch-Statutory", lmsBranchStatutory.createLmsBranchStatutory);

router.post("/list-Of-Branch-Statutory", lmsBranchStatutory.listOfBranchStatutory);
router.post("/update-Branch-Statutory", lmsBranchStatutory.updateBranchStatutory);
router.post("/get-Branch-Statutory", lmsBranchStatutory.getBranchStatutory);

module.exports=router;