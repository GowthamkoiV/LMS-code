const express = require('express');
const router = express.Router();
const lmspagePermission = require("../controllers/pagePermission.controller");

router.post("/create-Page-Permission", lmspagePermission.CreatePagePermission);
router.post('/list-lms-menu-pagepermission', lmspagePermission.listMenu);
router.post("/list-Of-Lms-Page-Permission", lmspagePermission.listOfLmsPagePermission);
router.post("/update-Page-Permission", lmspagePermission.updatePagePermission);
router.post("/get-Page-Permission", lmspagePermission.getPagePermission);

module.exports=router;