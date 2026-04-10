const express = require('express');
const router = express.Router();
const organization = require("../controllers/organization_group_institute_table.controller");


router
//organization table
   .post('/create-organization',organization.createOrganizationTable)
   .post('/list-organizations',organization.listOfOrganizations)
//Group table
   .post('/create-groupTable',organization.createGroup)
   .post('/list-groups',organization.listOfGroups)

   module.exports=router;