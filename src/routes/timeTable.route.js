const express = require('express');
const router = express.Router();
const TimeTable = require("../controllers/timeTable.controller");

router.post("/create-Time-Table", TimeTable.createTimeTable);

router.post("/list-Of-Time-Table", TimeTable.listOfTimeTable);
router.post("/get-Time-Table", TimeTable.getTimeTable);
router.post("/update-Time-Table", TimeTable.updateTimeTable);

module.exports=router;