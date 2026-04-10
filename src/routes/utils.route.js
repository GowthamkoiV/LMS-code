const express = require('express');
const router = express.Router();
const utilsController = require("../controllers/utils.controllers");

router.post("/fetch-pincode-details", utilsController.fetchingPincodeDetails)
router.post("/fetch-pincodes", utilsController.fetchPincodes)

module.exports=router;