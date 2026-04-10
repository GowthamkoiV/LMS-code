const express = require('express');
const router = express.Router();
const locationMasterController = require("../controllers/locationMaster.controller");

router.post("/locationMaster-Create", locationMasterController.locationMasterCreate)
router.post("/locationMaster-List", locationMasterController.locationMasterList)
router.post("/locationMaster-Detail", locationMasterController.locationDetailsById)
router.post("/PinCode-Details-ById", locationMasterController.PinCodeDetailsById)
router.post("/locationMaster-update", locationMasterController.locationMasterUpdate)
router.post("/locationMaster-Delete", locationMasterController.inActiveLocation)
module.exports = router;