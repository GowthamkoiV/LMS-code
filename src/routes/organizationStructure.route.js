const express = require('express');
const router = express.Router();
const organizationStructure = require("../controllers/organizationStructure.controller");

router
    .post('/create-organizationStructure',organizationStructure.createOrganizationStructure)
    .post('/list-organizationStructure',organizationStructure.listOrganizationStructure)
    .post('/list-byId-organizationStructure',organizationStructure.detailsById)


    //Academic master

    .post('/create-academic-master',organizationStructure.createAcademicYear)
    .post('/update-academicYear',organizationStructure.updateAcademicMaster)
    .post('/list-academicYear',organizationStructure.listOfAcademicYear)
    .post('/listbyId-academicYear',organizationStructure.listbyIdOfAcademicYear)

    module.exports=router