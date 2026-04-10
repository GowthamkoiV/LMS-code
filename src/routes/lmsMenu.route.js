const express = require('express');
const router = express.Router();
const lmsMenu = require("../controllers/lmsMenu.controller");

router.post("/create-Lms-Menu", lmsMenu.createLmsMenu);

router.post("/list-Of-Menu", lmsMenu.listOfMenu);
router.post("/list-Of-tailMenu", lmsMenu.listOfTailMenu);
router.post("/list-Of-SubMenu", lmsMenu.listOfSubMenu);
router.post("/update-menu", lmsMenu.updateMenu);
router.post("/get-menu", lmsMenu.getMenu);
router.post("/list-User-Pages",lmsMenu.listUserPages1);
router.post('/menu-list',lmsMenu.menuList)
module.exports=router;