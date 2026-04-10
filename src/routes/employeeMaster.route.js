const router = require('express').Router();
const lmsemployee = require('../controllers/lmsemployeemaster.controller');


router.post('/get-bulk-upload-employeemaster-columns',lmsemployee.getUploadBulkEmployeeMasterColumns);

router.post('/upload-bulk-lms-employeemaster',lmsemployee.uploadBulkEmployeeMaster);

router.post('/create-lms-employeemaster',lmsemployee.createlmsemployeemaster);

router.post('/list-lms-employeemaster', lmsemployee.getlmsemployeemasterDataAll);

router.post('/list-by-id-employeemaster',  lmsemployee.lmsemployeemastergetbyID);

router.post('/update-lms-employeemaster', lmsemployee.lmsemployeemasterupdatetable);

router.post('/create-lms-employeepersonaldetails',lmsemployee.createlmsemployeepersonaldetail);

router.post('/update-lms-employeepersonaldetails', lmsemployee.lmsemployeepersonaldetailUpdatetable);


router.post('/create-lms-empeducation', lmsemployee.lmsempeducationcreate);


router.post('/update-lms-empeducation', lmsemployee.updatelmsEmpEducation);
router.post('/active/inActive-eductaionInfo', lmsemployee.inActiveEmpEducationInfo);


router.post('/active/inActive-familyDetails',lmsemployee.inActiveFamilyDetails)

router.post('/create-lms-empfamilydetails', lmsemployee.createlmsempfamilydetails);


router.post('/update-lms-empfamilydetails', lmsemployee.updateempfamilydetail);

router.post('/create-lms-epjobdetails', lmsemployee.createlmsempjobdetails);



router.post('/update-lms-epjobdetails', lmsemployee.updatelmsempjobdetail);
router.post('/inActive-emp-job-info', lmsemployee.inActiveEmpJobDetails)

router.post('/create-lms-empsuspensionDetails', lmsemployee.createlmsempsuspensiondetails);


router.post('/update-lms-empsuspensionDetail', lmsemployee.lmsempsuspensiondetailsUpdate);

router.post('/active/inActiveSuspensionEmp', lmsemployee.lmsempsuspensionActiveStatuUpdate);

router.post('/check/user/name',lmsemployee.checkUserName)


// for upload the documents

router.post('/uploadDocs', lmsemployee.uploadDocs)
router.post('/check-exist-document',lmsemployee.checkIfDocumentExist)
router.post('/list-upload-docs', lmsemployee.listUploadDocs)
router.post('/deactive-upload-docs', lmsemployee.deactiveDocs)

// Document verification APIs
router.post('/send-otp-to-verify-document', lmsemployee.sendOptForDocumentVerification)
router.post('/verify-otp-for-document', lmsemployee.vefyOptForDocumentUpload)


// Api for employee auth

router.post('/create-Auth', lmsemployee.empAuth)
router.post('/update-Auth', lmsemployee.updateEmpAuth)


router.post("/fetch-post-office-taluk-district",  lmsemployee.fetchingTheAddressUsingPincode);

router.post('/inActive/active-employee',lmsemployee.inActiveUser)



// Resend Employee Temperory Registration Password 


module.exports = router;
