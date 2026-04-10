const router = require('express').Router();
const feeManagement = require('../controllers/feeManagement.controller');


router
    .post('/create-feeMaster', feeManagement.createFeeMaster)
    .post('/list-feeMaster', feeManagement.feeMasterList)
    .post('/listbyId-feeMaster', feeManagement.feeMasterById)
    .post('/check-exist-data',feeManagement.checkExistingFee)

    // FEE PACKAGE
    .post('/create-feePackage',feeManagement.createFeePackage)
    .post('/update-feePackage',feeManagement.updateFeePacakage)
    .post('/list-feePackage',feeManagement.feePackageList)
    .post('/feePackage-listbyId',feeManagement.feePackageListById)
    .post('/active-inactive-feePackage',feeManagement.activeinactiveFeePackage)
    .post('/inActive-feePackage-detail',feeManagement.inActiveFeePackageDetails)

    //FEE LINK 

    .post('/link-feeStructure',feeManagement.linkFeestructure)
    .post('/list-feeStructure',feeManagement.feeLinkList)
    .post('/listbyId-feeStructure',feeManagement.feeLinkListbyId)
    .post('/fee-structure-details',feeManagement.feeStructureDetails)
    .post('/unlink-feeStructure',feeManagement.unlinkFeestructureToStudent)

    //FEE COLLECTION

    .post('/list-of-fee-collection',feeManagement.listOfFeeCollection)
    .post('/fee-collection',feeManagement.feeCollectio)
    .post('/fee-details-list',feeManagement.studentDetails)
    .post('/list-of-feeServices',feeManagement.findFeeService)
    .post('/fee-receipt',feeManagement.feeReceipt)
    .post('/check-for-student',feeManagement.checkIfStudentExist)

module.exports = router

