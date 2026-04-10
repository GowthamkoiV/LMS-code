const express = require('express');
const router = express.Router();
const lmsBranchTable = require("../controllers/branchTable.controller");

router.post("/create-Lms-Branch-Table", lmsBranchTable.createLmsBranchTable);

router.post("/list-Of-Branch-Table", lmsBranchTable.listOfBranchTable);
router.post("/update-Branch-Table", lmsBranchTable.updateBranchTable);
router.post("/get-Branch-Table", lmsBranchTable.getBranchTable);

module.exports=router;