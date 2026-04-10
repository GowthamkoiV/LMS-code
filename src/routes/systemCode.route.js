const express = require('express');
const router = express.Router();
const systemCodeController = require("../controllers/systemCode.controller");

router.post("/systemCode-Create", systemCodeController.systemCodeCreate)
router.post("/systemCode-List", systemCodeController.systemCodeList)
router.post("/systemCode-Detail", systemCodeController.systemCodeDetail)
router.post("/systemCode-update", systemCodeController.systemCodeUpdate)
router.post("/systemCode-Delete", systemCodeController.systemCodeDelete)
router.post("/check-application-code", systemCodeController.checkingApplicationCode)
router.post('/systemCode-listbyCodeId',systemCodeController.listBycodeId)
router.post('/systemCode-listbySystemCodeId',systemCodeController.listBysystemCode)
router.post("/check-existing-ApplicationCode",systemCodeController.existingApplicationCode)
module.exports=router;