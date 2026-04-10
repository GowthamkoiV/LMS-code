"use strict"
const httpStatus = require('http-status');
const express = require("express");
const cors = require("cors");
const app = express();
const envConfig = require('../config')
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('../swaggerConfig'); // Import the Swagger configuration
const bodyParser = require('body-parser');

// IMPORT MIDDLEWARES
const { authenticateToken } = require("./middlewares/authToken");
const { logUserActivity } = require('./middlewares/userActionLogging');

// IMPORT ROUTES
const systemCodeRoute = require('./routes/systemCode.route');
const lmsPagesRoute = require('./routes/lmsPages.route');
const lmsMenuRoute = require('./routes/lmsMenu.route');
const locationMaster = require('./routes/locationMaster.route')
const organization = require('./routes/organization.route')
const organizationStructure = require('./routes/organizationStructure.route')
const subjectMasterRoute = require('./routes/lmsSubjectMaster.route')
const pagePermissionRoute = require('./routes/pagePermission.route')
const branchTableRoute = require('./routes/lmsBranchTable.route')
const branchStatutoryRoute = require('./routes/lmsBranchStatutory.route')
const timeTableRoute = require('./routes/timeTable.route')
const employeeMasterRoute = require('./routes/employeeMaster.route')
const http = require('http');
const https = require('https');
const fs = require('fs')
const studentExam = require('./routes/studentExam.routes')
const feeManagement = require('./routes/feeManagment.route')
const department = require('./routes/departmentMaster.route')
const user = require('./routes/user.route')


app.use(express.json({ limit: '50mb' }));
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// function errorHandler(err, req, res, next) {
//   // Log the error
//   console.error("hi",err);

//   // Handle the error response
//   res.status(500).json({
//     error: true,
//     message: 'Internal server error',
//   });
// }
// console.log()
// // Register the error handling middleware
// app.use(errorHandler);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const attendanceRoute = require('./routes/Attendance.routes');
// app.use(authenticateToken());
app.use(logUserActivity());

app.use('/', systemCodeRoute);
app.use('/', lmsPagesRoute);
app.use('/', lmsMenuRoute);
app.use('/', locationMaster)
app.use('/', locationMaster);
app.use('/', organization)
app.use('/', organizationStructure)
app.use('/', subjectMasterRoute)
app.use('/', pagePermissionRoute)
app.use('/', organizationStructure)
app.use('/', department)
app.use('/', user)
app.use('/', branchTableRoute)
app.use('/', branchStatutoryRoute)
app.use('/', timeTableRoute)
app.use('/', employeeMasterRoute)
app.use('/', studentExam)
app.use('/', feeManagement)

app.use('/', attendanceRoute)

// Changes for HTTPS server

let server;
let privateKey;
let certificate;
let credentials;

const keyPath = '/etc/apache2/ssl/vyko_certs_ssl/private.key';
const certificatePath = '/etc/apache2/ssl/vyko_certs_ssl/primary.crt';

// console.log("Key exists: ", fs.existsSync(keyPath));
// console.log("Certificate: ", fs.existsSync(certificatePath));

if (fs.existsSync(keyPath) && fs.existsSync(certificatePath)){
  privateKey  = fs.readFileSync(keyPath, 'utf8');
  certificate = fs.readFileSync(certificatePath, 'utf8');
  credentials = {key: privateKey, cert: certificate};
}

if (credentials){
  // console.log(">> Starting HTTPS server <<");
  server = https.createServer(credentials, app);
}
else{
  // console.log(">> Starting HTTP server <<");
  server = http.createServer(app);
}
server.listen(envConfig.PORT, function ()
  {
    // console.log(`${envConfig.NODE_ENV} server running...`)
});


app.use((req, res, next) => {

  const error = new Error(`Route Is Not Found`);
  error.status = 404;
  next(error)
});


app.use((error, req, res, next) => {
  res.status(error.status || 200);
  res.json({
    error: true,
    message: error.message,
    errorContent: error.stack
  });
});

