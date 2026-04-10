"use strict";
const httpStatus = require('http-status');
const model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service');
const { systemCodes } = require('../validation/systemCode.validation');
const { createAuth, updateAuth } = require("../validation/lmsemployeeauth.validation");
const EMPLOYEE_MASTER_ADD = require("../services/employee_master_add");
const { verify_phone_number, verify_email, EMP_REGISTRATION_MAIL, DOCUMENT_VERIFICATION_OTP } = require('../services/mobile_number_verification.service');
const { updateeducation } = require("../validation/updatelmsempeducation.validation")
const { suspensionDetails } = require("../validation/lmssuspentiondetail.validation")
const { designation } = require("../validation/lmsdesignationgrouplink.validation")
const { jobDetails } = require("../validation/lmsempjobdetails.validations")
const { family } = require("../validation/lmsempfamilydetails.validation")
const { arrearHeader } = require("../validation/lmsemparrearheader.validation")
const { codes } = require("../validation/lmsempercodes.validation")
const { employeeInfo, updateemployeeInfo, uploadDocs } = require("../validation/lmsdesignationgrouplink.validation");
const { Updateheader } = require("../validation/updatelmsemparrearheader.validation")
const { education } = require("../validation/lmsempeducation.validation")
const validator = require('validator');
const { getRemoteAddres } = require("../services/utilsServices")
const { attendance } = require("../validation/lmsempattendanceheader.validation")
const { personalDetails } = require("../validation/lmsemployeepersonaldetail.validation")
const { GENERATE_RANDOM_PASSWORD_HASH } = require('../services/passward_services');
const { updatedesignation } = require("../validation/updatelmsdesignationgrouplink.validation")
const config = require('../../config');
const { deduction } = require("../validation/lmsempfixdeduction.validation")
const sendErrorMessageAndLogIt = require('../services/errorMessageLogging.service');
const XLSX = require("xlsx");
const {
    v1: uuidv1,
    v4: uuidv4,
    validate
} = require('uuid');


function removeGeneralColumns(tableArray, generalColumnsArray) {
    for (let i = 0; i < tableArray.length; i++) {
        for (let j = 0; j < generalColumnsArray.length; j++) {
            if (tableArray[i] === generalColumnsArray[j]) {
                tableArray.splice(i, 1);
                i--;
            }
        }
    }
    return tableArray;
}
const GENERAL_COLUMNS = ['id', 'groupId', 'organizationId', 'institutionId', 'formname', 'formName', 'terminalId', 'createdAt', 'updatedAt', 'userId', 'isActive', 'isDeleted'];
const employeeMasterColumnsToRemoveList = [...GENERAL_COLUMNS, 'confirmationDueOn', 'actuallyConfirmation', 'noticePeriod', 'dateOfResignation', 'dateOfLeaving', 'dateOfSeparation', 'dateOfTermination', 'fingerPrint', 'dateOfReJoining', 'employeeId', 'employeeCode', 'pf1', 'pf2', 'paymentMode',
    'employeeImage', 'otAllowed', 'otCategory', 'dateOfBirth', 'maritalStatus', 'leaveCategory', 'payCategory', 'panNumber', 'mothertTongue', 'paymentMode', 'photo', 'medicalCheckCategory', 'medicalCheckStatus', 'exemptId', 'formCode', 'isMobileVerified', 'isEmailVerified', 'documentVerified', 'costCenterCode'];

function getEmployeeBulkUploadColumnNames() {
    let
        employeeMasterColumnArray = Object.keys(model.lms_emp_master.tableAttributes)
    // employeePersonalDetailColumnArray = Object.keys(model.hrmemployeepersonaldetail.tableAttributes),
    // employeeEducationColumnArray = Object.keys(model.hrmempeducation.tableAttributes),
    // employeeFamilyDetailsColumnArray = Object.keys(model.hrmempfamilydetails.tableAttributes),
    // employeeJobDetailsColumnArray = Object.keys(model.hrmempjobdetails.tableAttributes);

    employeeMasterColumnArray = removeGeneralColumns(employeeMasterColumnArray, employeeMasterColumnsToRemoveList).map(columnName => "EM-" + columnName);
    // employeePersonalDetailColumnArray = removeGeneralColumns(employeePersonalDetailColumnArray, employeePersonalDetailColumnsToRemoveList).map(columnName => "EPD-" + columnName);
    // employeeEducationColumnArray = removeGeneralColumns(employeeEducationColumnArray, employeeEducationColumnsToRemoveList).map(columnName => "EE-" + columnName);
    // employeeFamilyDetailsColumnArray = removeGeneralColumns(employeeFamilyDetailsColumnArray, employeeFamilyDetailsColumnsToRemoveList).map(columnName => "EFD-" + columnName);
    // employeeJobDetailsColumnArray = removeGeneralColumns(employeeJobDetailsColumnArray, employeeJobDetailsColumnsToRemoveList).map(columnName => "EJD-" + columnName);

    let allColumnsArray = [employeeMasterColumnArray,
        // employeePersonalDetailColumnArray, 
        // employeeFamilyDetailsColumnArray, 
        // employeeJobDetailsColumnArray, 
        // employeeEducationColumnArray
    ];
    allColumnsArray = allColumnsArray.flat();
    return {
        allColumnsArray,
        employeeMasterColumnArray,
        // employeePersonalDetailColumnArray,
        // employeeEducationColumnArray,
        // employeeFamilyDetailsColumnArray,
        // employeeJobDetailsColumnArray
    };
}

var getApplicationCode = async (codeId) => {

    let code = await model.lms_application_codes.findOne({
        where: {
            codeId
        }
    })


    return code.applicationCode
}
exports.getUploadBulkEmployeeMasterColumns = async (req, res, next) => {
    try {
        let { allColumnsArray } = getEmployeeBulkUploadColumnNames();

        let dummyRow = []

        for (let a = 0; a < allColumnsArray.length; a++) {
            if (allColumnsArray[a] == `EM-employmentType`) {
                dummyRow.push(await getApplicationCode('ET'))
            } else if (allColumnsArray[a] == `EM-employeeGroup`) {
                dummyRow.push(await getApplicationCode('EG'))
            } else if (allColumnsArray[a] == `EM-sex`) {
                dummyRow.push(await getApplicationCode('G'))
            } else if (allColumnsArray[a] == `EM-maritalStatus`) {
                dummyRow.push(await getApplicationCode('MS'))
            } else if (allColumnsArray[a] == `EM-currentDepartment`) {
                let dep = await model.lms_department_master.findOne({
                    where: {
                        isActive: 1,
                        isDeleted: 0
                    },
                    order: [["id", "DESC"]]
                })
                dummyRow.push(dep.departmentCode)
            } else if (allColumnsArray[a] == `EM-currentDesignation`) {
                dummyRow.push(await getApplicationCode('ED'))
                // } else if (allColumnsArray[a] == `EM-payCategory`) {
                //     dummyRow.push(await getApplicationCode('PG'))
                // } else if (allColumnsArray[a] == `EM-leaveCategory`) {
                //     let leaveCat = await model.lms_emp_leave_category.findOne({
                //         where: {
                //             isActive: 1,
                //             isDeleted: 0
                //         },
                //         order: [["id", "DESC"]]
                //     })
                //     dummyRow.push(leaveCat.leaveCategory)
            } else if (allColumnsArray[a] == `EM-mothertTongue`) {
                dummyRow.push(await getApplicationCode("MO"))
            } else if (allColumnsArray[a] == `EM-locationPosted`) {
                dummyRow.push("")
            } else {
                dummyRow.push(0)
            }
        }
        return res.send({
            error: false,
            message: "list of columns",
            result: { allColumnsArray, dummyRow },
            count: allColumnsArray.length,
        })

    }
    catch (error) {
        // console.log(error);
        next(error)
        // await sendErrorMessageAndLogIt(['find', 'failed', 'employee master bulk cols.'], error, __filename, res, req)
    }
}

async function addRecordToTable(mainArrayObject, tableColumnArray, tableArray, tempLoginData, tableNamePrefix, generalDataObject, terminalId) {
    let newObject = {};
    tableColumnArray.forEach(colName => {
        newObject[colName.replace(tableNamePrefix + "-", "")] = mainArrayObject[colName];
    })
    // EMP Details     


    let getInstituteDetails = await model.lms_institution_table.findOne({
        where: {
            [Op.and]: [
                { id: generalDataObject.institutionId },
                { isActive: 1 },
                { isDeleted: 0 }
            ]
        },

        attributes: [[sequelize.col("lms_institution_table.institutionShortName"), "empPrefix"], 'id', 'organizationId', 'groupId'],
        raw: true
    })


    const getdetail = await model.lms_emp_master.findOne({
        where: {
            [Op.and]: [
                { employeeCode: { [Op.like]: `${getInstituteDetails.empPrefix}%` } },
            ]
        },
        order: [["id", "DESC"]],
        attributes: ["employeeId", "employeeCode",]
    })



    generalDataObject.organizationId = getInstituteDetails.organizationId
    generalDataObject.institutionId = getInstituteDetails.id
    generalDataObject.groupId = getInstituteDetails.groupId

    let empId
    let emplcode


    empId = getdetail ? Number(getdetail.employeeId.slice(getInstituteDetails.empPrefix.length)) + 1 : 1
    emplcode = getdetail ? Number(getdetail.employeeCode.slice(getInstituteDetails.empPrefix.length)) + 1 : 1
    empId = `${getInstituteDetails.empPrefix}00${empId}`;
    emplcode = `${getInstituteDetails.empPrefix}${emplcode}`; let loginId = empId

    // console.log(empId)
    // console.log(emplcode)

    Object.assign(newObject, generalDataObject);


    // Add employeeId and employeeCode to all the table bulk creation array.
    // Object.assign(newObject, {
    //     employeeId: mainArrayObject["EM-employeeId"],
    //     employeeCode: mainArrayObject["EM-employeeCode"]
    // })
    Object.assign(newObject, {
        employeeId: empId,
        employeeCode: emplcode
    })



    const { encPassword, hashedPassword } = await GENERATE_RANDOM_PASSWORD_HASH()

    // let roleId = await model.hrmsystemcode.findOne({
    //     where: {
    //         applicationCode: "ROLES00035",
    //         codeId: "ROLES"
    //     },
    //     raw: true
    // })

    // let roleTypeId = await model.hrmsystemcode.findOne({
    //     where: {
    //         applicationCode: "ROLETY0061",
    //         codeId: "ROLETY"
    //     },
    //     raw: true
    // })

    // let userLogin = {
    //     loginId,
    //     organizationId: generalDataObject.organizationId,
    //     groupId: generalDataObject.groupId,
    //     institutionId: generalDataObject.institutionId,
    //     firstName: newObject.firstName,
    //     SecondName: newObject.middleName,
    //     userName: newObject.emailId,
    //     email: newObject.emailId,
    //     mobileNumber: newObject.mobileNumber,
    //     addressline1: newObject.addressline1,
    //     country: newObject.country,
    //     state: newObject.state,
    //     city: newObject.city,
    //     pincode: newObject.pincode,
    //     department: newObject.currentDepartment,
    //     employeeId: empId,
    //     empCode: emplcode,
    //   //  role: roleId ? roleId.id : 0,
    //     userType: '21793',
    //   //  roleTypeId: roleTypeId ? roleTypeId.id : 0,
    //     password: encPassword,
    //     terminalId: terminalId,
    //     gender: newObject.sex,
    //     displayName: newObject.displayName,
    //     // uuid,
    //     formName: newObject.formName,
    //     encryptedPassword: hashedPassword,
    //     // userType: userTypeId,
    //     // userSignature: validate.userSignature,
    //     // userSignatureBase64: validate.userSignature,
    //     userId: newObject.userId,
    //     formCode:newObject

    // }
    tableArray.push(newObject);
    // tempLoginData.push(userLogin)
}

const employeeMasterColumnSystemCodes = [
    {
        columnName: 'employmentType',
        codeId: 'ET'
    },
    {
        columnName: 'employeeGroup',
        codeId: 'EG'
    },
    // Gender
    {
        columnName: 'sex',
        codeId: 'G'
    },
    {
        columnName: 'maritalStatus',
        codeId: 'MS'
    },
    {
        columnName: 'costCenterCode',
        codeId: 'CCC'
    },
    {
        columnName: 'currentDesignation',
        codeId: 'EDC'
    },
    {
        columnName: 'payCategory',
        codeId: 'EPC'
    },
    {
        columnName: 'leaveCategory',
        codeId: 'LC'
    },
    {
        columnName: 'mothertTongue',
        codeId: 'MO'
    },
    {
        columnName: 'paymentMode',
        codeId: 'PY'
    },
    // NOT FOUND
    {
        columnName: 'locationPosted',
        codeId: ''
    },
    {
        columnName: 'medicalCheckCategory',
        codeId: ''
    },
    // ot_grade_type
    {
        columnName: 'otCategory',
        codeId: 'GT'
    },
    {
        columnName: 'idProofType',
        codeId: 'IDP'
    },
]

function parseRecordsSystemCodeMapping(array, systemCodeArray, systemCodesColumnMap) {
    return array.map((record) => {
        systemCodesColumnMap.forEach((column) => {
            let replacementValue = '';

            replacementValue = systemCodeArray.find((systemCode) => {
                if (systemCode.dataValues.codeId == column.codeId && systemCode.dataValues.replaceString == record[column.columnName]) {
                    return true;
                }
            })

            // TODO: uncomment below to throw error for validation;
            // if(!replacementValue){
            //     throw new Error(`System code not found! - ${record?.employeeId}`);
            // }

            if (replacementValue) {
                record[column.columnName] = replacementValue.dataValues.applicationCode;
            }


        })
        return record;
    })
}

exports.uploadBulkEmployeeMaster = async (req, res, next) => {
    const transaction = await sequelizeTransaction()

    try {

        let { file, organizationId, institutionId, groupId, userId, formCode, url } = req.body;

        organizationId = 1;
        institutionId = 1;
        groupId = 1;

        if (!file?.length || !file?.[0]?.files?.[0]) {
            throw new Error("File not recieved!");
        }

        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });


        // const uploadPath = path.join(`org${organizationId}bus${institutionId}grp${groupId}`, "employee_bulk_upload");

        // uploadFile(file[0]?.name, uploadPath, file?.[0]?.files?.[0]);

        const excelFileData = file?.[0]?.files?.[0].split(';base64,').pop();

        let workbook = XLSX.read(excelFileData, {
            type: "base64"
        });

        if (!workbook?.SheetNames?.length) {
            throw new Error("No sheets found!")
        }

        const sheetName = workbook?.SheetNames?.[0];

        let XL_row_object = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName])

        if (!XL_row_object?.length) {
            throw new Error("No records to insert!")
        }

        // Generating bulk create arrays

        let
            employeeMasterBulkCreateArray = [],
            tempUserLogin = [];
        // employeePersonalDetailBulkCreateArray = [],
        // employeeEducationBulkCreateArray = [],
        // employeeFamilyDetailsBulkCreateArray = [],
        // employeeJobDetailsBulkCreateArray = [];

        let generalDataObject = { organizationId, institutionId, groupId, userId, formCode, terminalId };


        // removeGeneralColumns(employeeMasterColumnArray, GENERAL_COLUMNS);
        // removeGeneralColumns(employeePersonalDetailColumnArray, GENERAL_COLUMNS);
        // removeGeneralColumns(employeeEducationColumnArray, GENERAL_COLUMNS);
        // removeGeneralColumns(employeeFamilyDetailsColumnArray, GENERAL_COLUMNS);
        // removeGeneralColumns(employeeJobDetailsColumnArray, GENERAL_COLUMNS);



        let {
            employeeMasterColumnArray,
            // employeePersonalDetailColumnArray,
            // employeeEducationColumnArray,
            // employeeFamilyDetailsColumnArray,
            // employeeJobDetailsColumnArray,
        } = getEmployeeBulkUploadColumnNames();

        // console.log(XL_row_object)

        for (let i = 0; i < XL_row_object.length; i++) {

            await addRecordToTable(XL_row_object[i], employeeMasterColumnArray, employeeMasterBulkCreateArray, tempUserLogin, "EM", generalDataObject, terminalId);
            // addRecordToTable(XL_row_object[i], employeePersonalDetailColumnArray, employeePersonalDetailBulkCreateArray, "EPD");
            // addRecordToTable(XL_row_object[i], employeeEducationColumnArray, employeeEducationBulkCreateArray, "EE");
            // addRecordToTable(XL_row_object[i], employeeFamilyDetailsColumnArray, employeeFamilyDetailsBulkCreateArray, "EFD");
            // addRecordToTable(XL_row_object[i], employeeJobDetailsColumnArray, employeeJobDetailsBulkCreateArray, "EJD");
        }

        const systemCodeArray = await model.lms_application_codes.findAll({
            where: {
                isActive: 1,
            },
            transaction,
        })

        employeeMasterBulkCreateArray = parseRecordsSystemCodeMapping(employeeMasterBulkCreateArray, systemCodeArray, employeeMasterColumnSystemCodes, generalDataObject, terminalId);

        // console.log(employeeMasterBulkCreateArray)
        // employeePersonalDetailBulkCreateArray = parseRecordsSystemCodeMapping(employeePersonalDetailBulkCreateArray, systemCodeArray, employeePersonalDetailColumnSystemCodes);
        // employeeEducationBulkCreateArray = parseRecordsSystemCodeMapping(employeeEducationBulkCreateArray, systemCodeArray, employeeEducationColumnSystemCodes);
        // employeeFamilyDetailsBulkCreateArray = parseRecordsSystemCodeMapping(employeeFamilyDetailsBulkCreateArray, systemCodeArray, employeeFamilyDetailsColumnSystemCodes);
        // employeeJobDetailsBulkCreateArray = parseRecordsSystemCodeMapping(employeeJobDetailsBulkCreateArray, systemCodeArray, employeeJobDetailsColumnSystemCodes);


        let bulkCreationPromise = [];

        bulkCreationPromise[0] = model.lms_emp_master.bulkCreate(
            employeeMasterBulkCreateArray, {
            transaction
        });

        // bulkCreationPromise[1] = model.lms_user.bulkCreate(
        //     tempUserLogin, {
        //     transaction
        // });

        // bulkCreationPromise[1] = model.hrmemployeepersonaldetail.bulkCreate(
        //     employeePersonalDetailBulkCreateArray, {
        //     transaction
        // });

        // bulkCreationPromise[2] = model.hrmempeducation.bulkCreate(
        //     employeeEducationBulkCreateArray, {
        //     transaction
        // });

        // bulkCreationPromise[3] = model.hrmempfamilydetails.bulkCreate(
        //     employeeFamilyDetailsBulkCreateArray, {
        //     transaction
        // });

        // bulkCreationPromise[4] = model.hrmempjobdetails.bulkCreate(
        //     employeeJobDetailsBulkCreateArray, {
        //     transaction
        // });

        let bulkCreation = await Promise.all(bulkCreationPromise);

        await transaction.commit();

        // for (let m = 0; m < tempUserLogin.length; m++) {
        //     let resetLink = `${url}${config.PASSWORD_RESET_SCREEN_PATH}?token=${tempUserLogin[m].password}`
        //     let mailData = {
        //         empName: tempUserLogin[m].displayName,
        //         email: tempUserLogin[m].email,
        //         password: cryptr.decrypt(tempUserLogin[m].password),
        //         empCode: tempUserLogin[m].empCode,
        //         link: resetLink,
        //         siteLink: `${url}${config.PASSWORD_RESET_SCREEN_PATH}`
        //     }

        //     await EMP_REGISTRATION_MAIL(mailData)
        // }

        return res.send({
            error: false,
            message: "Successfully save employee master data!",
            result: bulkCreation,
        });

    }
    catch (error) {

        // console.log(error)
        await transaction.rollback();
        next(error)
        // await sendErrorMessageAndLogIt(['create', 'failed', 'bulk upload for employee master.'], error, __filename, res, req)
    }
}
exports.createlmsemployeemaster = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });
        const validate = await employeeInfo.validateAsync(req.body);
        let getInstituteDetails = await model.lms_institution_table.findOne({
            where: {
                [Op.and]: [
                    { id: validate.institutionId },
                    { isActive: 1 },
                    { isDeleted: 0 }
                ]
            },
            attributes: [[sequelize.col("lms_institution_table.institutionShortName"), "empPrefix"], 'id', 'organizationId', 'groupId'],
            raw: true
        })
        const getdetail = await model.lms_emp_master.findOne({
            where: {
                [Op.and]: [
                    { employeeCode: { [Op.like]: `${getInstituteDetails.empPrefix}%` } },
                ]
            },
            order: [["id", "DESC"]],
            attributes: ["employeeId", "employeeCode",]
        })
        validate.organizationId = getInstituteDetails.organizationId
        validate.institutionId = getInstituteDetails.id
        validate.groupId = getInstituteDetails.groupId




        let empId = getdetail ? Number(getdetail.employeeId.slice(getInstituteDetails.empPrefix.length)) + 1 : 1
        let emplcode = getdetail ? Number(getdetail.employeeCode.slice(getInstituteDetails.empPrefix.length)) + 1 : 1
        empId = `${getInstituteDetails.empPrefix}00${empId}`;
        emplcode = `${getInstituteDetails.empPrefix}${emplcode}`;
        let loginId = empId

        let isEmail = validate.emailId ? validator.isEmail(validate.emailId) : false

        if (validate.emailId && !isEmail) {
            return res.send(
                {
                    error: true,
                    message: 'Please Provide Valid Email.'
                }
            )
        }
        // if(validate?.biometricCode?.length){
        //     const existingBiometricEmployee = await model.lms_emp_master.findOne({
        //         where: {
        //             biometricCode: validate.biometricCode,
        //             organizationId: validate.organizationId,
        //             institutionId: validate.institutionId,
        //             isActive: 1,
        //             isDeleted: 0
        //         }
        //     });

        //     if (existingBiometricEmployee) {
        //         return res.send({
        //             error: true,
        //             message: 'Biometric Code already exists for another employee.'
        //         })
        //     }
        // }
        let data;


        if(validate.stdRegnId){
        let checkStdId = await model.lms_emp_master.findOne({
            where: {
                stdRegnId: validate.stdRegnId
            }
        })

        if (checkStdId) {
            return res.send({
                error: true,
                message: ` student reg Id ${validate.stdRegnId} already exist`
            })
        }
    }

        const employee = await model.lms_emp_master.findOne({
            where: {
                [Op.and]: [
                    { emailId: validate.emailId },

                ]

            },
        })
        if (employee) {
            return res.send({
                error: true,
                message: "Profile Already Created"
            })
        }
        else {
            data = await model.lms_emp_master.create({
                employeeId: empId,
                employeeCode: emplcode,
                groupId: validate.groupId,
                organizationId: validate.organizationId,
                institutionId: validate.institutionId,
                biometricCode: validate.biometricCode,
                firstName: validate.firstName,
                middleName: validate.middleName,
                stdRegnId: validate.stdRegnId,
                employCategory: validate.employCategory,
                lastName: validate.lastName,
                userType: validate.userType,
                displayName: validate.displayName,
                uanNumber: validate.uanNumber,
                employeeImage: validate.employeeImage,
                mobileNumber: validate.mobileNumber,
                employmentType: validate.employeeType, contractPeriod: validate.contractPeriod, probationPeriod: validate.probationPeriod, probationaryExpiryDate: validate.probationaryExpiryDate,
                contractExpiryDate: validate.contractExpiryDate, employeeGroup: validate.employeeGroup, physicallyHandicapped: validate.physicallyHandicapped,
                pfApplicable: validate.pfApplicable, pfNumber: validate.pfNumber, attendanceApplicable: validate.attendanceApplicable,
                dateOfBirth: validate.dateOfBirth, sex: validate.sex, dateOfJoining: validate.dateOfJoining, dateOfReJoining: validate.oldCode,
                dateOfLeaving: validate.dateOfLeaving, actuallyConfirmation: validate.actuallyConfirmation, noticePeriod: validate.noticePeriod,
                dateOfResignation: validate.dateOfResignation, dateOfTermination: validate.dateOfTermination, currentDepartment: validate.currentDepartment,
                currentDesignation: validate.currentDesignation, totalCtc: validate.totalCtc,
                payCategory: validate.payCategory, emailId: validate.emailId, leaveCategory: validate.leaveCategory,
                panNumber: validate.panNumber, locationPosted: validate.locationPosted, medicalCheckCategory: validate.medicalCheckCategory,
                medicalCheckStatus: validate.medicalCheckStatus, exemptId: validate.exemptId, uidNumber: validate.uidNumber,
                pfRestrictedTo: validate.restrictedTo, esiNumber: validate.esiNumber, formCode: validate.formCode,
                userId: validate.userId, terminalId: terminalId, idProofNo: validate.idProofNo, idProofType: validate.idProofType,
                esiApplicable: validate.esiApplicable, lwfApplicable: validate.lwfApplicable,
                previousDepartment: validate.previousDepartment,
                previousDesignation: validate.previousDesignation,
                previousEmpCode: validate.previousEmpCode
            },
                {
                    transaction
                },
            )



            // let roleId = await model.lms_application_codes.findOne({
            //   where:{
            //     applicationCode : "ROLES00035",
            //     codeId: "ROLES"
            //   },
            //   transaction,
            //   raw: true
            // })

            // let roleTypeId = await model.lms_application_codes.findOne({
            //   where:{
            //     applicationCode : "ROLETY0061",
            //     codeId: "ROLETY"
            //   },
            //   transaction,
            //   raw: true
            // })


            if (validate.createUser == 1) {

                const { encPassword, hashedPassword, randomPass } = await GENERATE_RANDOM_PASSWORD_HASH()
                const password = randomPass

                if (validate.userType === "R0002") {
                    validate.userName = `${empId}@employee`
                } else {
                    validate.userName = `${empId}@student`
                }


                const uuid = uuidv4()

                const createUsers = await model.lms_user.create({
                    loginId,
                    organizationId: validate.organizationId,
                    groupId: validate.groupId,
                    institutionId: validate.institutionId,
                    firstName: validate.firstName,
                    displayName: validate.displayName,
                    SecondName: validate.middleName,
                    userName: validate.userName,
                    email: validate.emailId,
                    mobileNumber: validate.mobileNumber,
                    dateOfBirth: validate.dateOfBirth,
                    addressline1: validate.addressline1,
                    country: validate.country,
                    state: validate.state,
                    city: validate.city,
                    userType: validate.userType,
                    pincode: validate.pincode,
                    uanNumber: validate.uanNumber,
                    department: validate.currentDepartment,
                    employeeId: empId,
                    // role: roleId ? roleId.id : 0,
                    //     userType: '21793',
                    // roleTypeId: roleTypeId ? roleTypeId.id : 0,
                    password: encPassword,
                    terminalId: terminalId,
                    gender: validate.sex,
                    uuid,
                    formCode: validate.formCode,
                    encryptedPassword: hashedPassword,
                    // userType: userTypeId,
                    // userSignature: validate.userSignature,
                    // userSignatureBase64: validate.userSignature,
                    userId: validate.userId
                }, {
                    transaction
                });



                let resetLink = `${validate.url}${config.PASSWORD_RESET_SCREEN_PATH}?token=${uuid}`

                let mailData = {
                    empName: validate.displayName,
                    email: validate.emailId,
                    userName: validate.userName,
                    password,
                    empCode: emplcode,
                    link: resetLink,
                    siteLink: `${validate.url}${config.PASSWORD_RESET_SCREEN_PATH}`
                }

                let sendMail = await EMP_REGISTRATION_MAIL(mailData)

                if (!sendMail) {
                    // await fnRollback(transaction)
                    // return res.status(200).json({error: true, message: "Unable to send Mail"})
                    // console.log("Could not sent mail", sendMail);
                }
            }
        }


        await transaction.commit();
        res.status(httpStatus.OK).json({ error: false, type: 'success', message: 'Created Sucessfully', result: data }).end();
    }
    catch (error) {
        // console.log(error)
        await transaction.rollback();
        return res.status(200).json({ error: true, message: error.toString() })
        // await sendErrorMessageAndLogIt(['create', 'failed', 'employee master.'], error, __filename, res, req)
    }
}
exports.getlmsemployeemasterDataAll = async (req, res, next) => {
    try {
        let { page, organizationId, groupId, displayName, employeeCode, locationPosted,
            currentDepartment, currentDesignation, employmentType, employeeGroup, institutionId, columns, userType, Designation, sex, genderValue,
            emailId, stdRegnId, mobileNumber, departmentName, isDropdown } = req.body;

        // const limit = page ? 10 : undefined;
        // const offset = page ? (page - 1) * limit : undefined;


        if (isDropdown == 1) {

            displayName = displayName ? { displayName } : undefined
            userType = userType ? { userType } : undefined
            mobileNumber = mobileNumber ? { mobileNumber } : undefined
            employmentType = employmentType ? { employmentType } : undefined
            currentDesignation = currentDesignation ? { currentDesignation } : undefined
            currentDepartment = currentDepartment ? { currentDepartment } : undefined
            sex = sex ? { sex } : undefined
            emailId = emailId ? { emailId } : undefined
            stdRegnId = stdRegnId ? { stdRegnId } : undefined
            employmentType = employmentType ? { employmentType } : undefined
        }

        else {

            let searchObject = {};
            columns?.forEach((columnItem) => {
                if (columnItem?.searchable && columnItem?.search?.value) {
                    Object.assign(searchObject, { [columnItem?.data]: columnItem?.search?.value });
                }
            })



            displayName = searchObject?.displayName ? searchObject?.displayName : displayName;
            userType = searchObject?.userType ? searchObject?.userType : userType;
            Designation = searchObject?.Designation ? searchObject?.Designation : Designation
            mobileNumber = searchObject?.mobileNumber ? searchObject?.mobileNumber : mobileNumber
            genderValue = searchObject?.genderValue ? searchObject?.genderValue : genderValue
            emailId = searchObject?.emailId ? searchObject?.emailId : emailId
            employmentType = searchObject?.employmentType ? searchObject?.employmentType : employmentType
            stdRegnId = searchObject?.stdRegnId ? searchObject?.stdRegnId : stdRegnId
            departmentName = searchObject?.departmentName ? searchObject?.departmentName : departmentName



            let departmentCodeList

            if (departmentName) {


                departmentCodeList = (await model.lms_department_master.findAll({
                    where: {
                        [Op.and]: [
                            {
                                departmentName: {
                                    [Op.like]: `%${departmentName}%`
                                }
                            }
                        ]
                    },
                    attributes: ["departmentCode"],
                }))?.map((rowItem) => rowItem?.departmentCode);



            }


            currentDepartment = departmentCodeList?.length ? {
                currentDepartment: {
                    [Op.in]: [departmentCodeList]
                }
            } : undefined
            // // institutionId = institutionId ? { institutionId } : undefined
            // employeeGroup = employeeGroup ? { employeeGroup } : undefined
            // employeeCode = employeeCode ? { employeeCode } : undefined
            // locationPosted = locationPosted ? { locationPosted } : undefined
            // employmentType = employmentType ? { employmentType } : undefined
            // currentDesignation = currentDesignation ? { currentDesignation } : undefined
            // currentDepartment = currentDepartment ? { currentDepartment } : undefined

            displayName = displayName ? sequelize.where(sequelize.col('lms_emp_master.displayName'), 'LIKE', `%${displayName}%`) : undefined;
            userType = userType ? sequelize.where(sequelize.col('getRoleTypeValue.applicationCodeDesc'), 'LIKE', `%${userType}%`) : undefined;
            mobileNumber = mobileNumber ? sequelize.where(sequelize.col('lms_emp_master.mobileNumber'), 'LIKE', `%${mobileNumber}%`) : undefined;
            currentDesignation = Designation ? sequelize.where(sequelize.col('getDesgDetails.applicationCodeDesc'), 'LIKE', `%${Designation}%`) : undefined;
            sex = genderValue ? sequelize.where(sequelize.col('genderDetails.applicationCodeDesc'), 'LIKE', `%${genderValue}%`) : undefined;
            emailId = emailId ? sequelize.where(sequelize.col('lms_emp_master.emailId'), 'LIKE', `%${emailId}%`) : undefined;
            stdRegnId = stdRegnId ? sequelize.where(sequelize.col('lms_emp_master.stdRegnId'), 'LIKE', `%${stdRegnId}%`) : undefined;
            employmentType = employmentType ? sequelize.where(sequelize.col('getempTypeDetails.applicationCodeDesc'), 'LIKE', `%${employmentType}%`) : undefined;



        }
        const list = await model.lms_emp_master.unscoped().findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    displayName,
                    userType,
                    mobileNumber,
                    currentDesignation,
                    sex,
                    emailId,
                    stdRegnId,
                    employmentType,
                    currentDepartment
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "genderDetails",
                    where: {
                        codeId: "G"
                    },
                    attributes: [],
                    required: false
                },
                {
                    model: model.lms_department_master,
                    as: "getDeptDetails",
                    attributes: [],
                    required: false

                },
                {
                    model: model.lms_application_codes,
                    as: "getDesgDetails",
                    attributes: [],
                    required: false

                },
                {
                    model: model.lms_application_codes,
                    as: "getempTypeDetails",
                    attributes: [],
                    required: false

                },
                {
                    model: model.lms_application_codes,
                    as: "getRoleTypeValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "getEmpGroup",
                    where: {
                        codeId: "EG"
                    },
                    attributes: [],
                    required: false

                }

            ],
            attributes: {
                include: [
                    [sequelize.col("genderDetails.applicationCodeDesc"), "genderValue"],
                    [sequelize.col("getRoleTypeValue.applicationCodeDesc"), "roleTypeValue"],
                    [sequelize.col("getDeptDetails.departmentName"), "departmentName"],
                    [sequelize.col("getDesgDetails.applicationCodeDesc"), "Designation"],
                    [sequelize.col("getempTypeDetails.applicationCodeDesc"), "empType"],
                    [sequelize.col("getEmpGroup.applicationCodeDesc"), "empGroupName"],
                ],
            },
            raw: true,


            order: [['id', 'DESC']],
            // limit,
            // offset,


        });

        for (let i = 0; i < list.length; i++) {

            let findUser = await model.lms_user.unscoped().findOne({
                where: {
                    loginId: list[i].employeeId
                },
                raw: true
            })

            // console.log(findUser,"findUser")
            // console.log(findUser.isActive,"isCtive")

            list[i].userActiveStaus = findUser?.isActive

            if (!findUser) {
                list[i].createUser = 0
            }
        }
        return res.status(200).json({
            error: false,
            // pageCount: count,
            result: list,
        });
    }
    catch (error) {
        next(error)
        // await sendErrorMessageAndLogIt(['find', 'failed', 'all employee master data.'], error, __filename, res, req)
    }
}
// exports.getbyId = async (req, res, next) => {
//     try {

//         const { employeeCode } = req.body
//         const resultData = await model.lms_emp_master.findOne({
//             where: { employeeCode },
//             include: [
//                 {
//                     model: model.lms_department_master,
//                     as: "getDeptDetails",
//                     attributes: []
//                 },
//                 {
//                     model: model.lms_application_codes,
//                     as: "genderDetails",
//                     where: {
//                         codeId: "G"
//                     },
//                     attributes: []
//                 }
//             ],
//             attributes: {
//                 include: [
//                     [Sequelize.col("getDeptDetails.departmentName"), "depName"],
//                     [Sequelize.col("genderDetails.applicationCodeDesc"), "gender"]
//                 ]
//             },

//         })
//         if (!resultData) {
//             return res.send({
//                 error: true,
//                 message: "Employee Details Not Found"
//             })
//         }
//         const resultData1 = await model.lms_emp_personal_detail.findAll({
//             where:
//                 { employeeCode: resultData.employeeCode },
//         })
//         resultData.dataValues.childrens = resultData1
//         return res.status(200).json({
//             error: false,
//             message: "Details of Employee",
//             result: resultData
//         });

//     } catch (error) {
//         //next(error);
//         await sendErrorMessageAndLogIt(['find', 'failed', 'Order Detail'], error, __filename, res, req)

//     }
// }
exports.lmsemployeemastergetbyID = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        let { id, employeeId } = req.body

        id = id ? { id } : undefined
        employeeId = employeeId ? { employeeId } : undefined
        const data = await model.lms_emp_master.findOne({
            where: {
                [Op.and]: [
                    id,
                    employeeId
                ]
            },
            include: [

                {
                    model: model.lms_application_codes,
                    as: 'getIdProof',
                    required: false,
                    attributes: [],
                },
                {
                    model: model.lms_application_codes,
                    as: "getRoleTypeValue",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "getDesgDetails",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "getempTypeDetails",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_application_codes,
                    as: "genderDetails",
                    required: false,
                    attributes: []
                },
                {
                    model: model.lms_department_master,
                    as: "getDeptDetails",
                    required: false,
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("getIdProof.applicationCodeDesc"), "idProofName"],
                    [sequelize.col("getRoleTypeValue.applicationCodeDesc"), "userTypeValue"],
                    [sequelize.col("getDesgDetails.applicationCodeDesc"), "designation"],
                    [sequelize.col("getempTypeDetails.applicationCodeDesc"), "empTypeValue"],
                    [sequelize.col("genderDetails.applicationCodeDesc"), "genderValue"],
                    [sequelize.col("getDeptDetails.departmentName"), "departmentName"]

                ]
            },
            transaction: transaction
        });

        if (!data) {
            return res.status(200).json({
                error: true,
                message: "Employee/Student details not found"
            })
        }


        const checkUser = await model.lms_user.unscoped().findOne({
            where: {
                [Op.and]: [
                    { loginId: data.employeeId },
                ]

            },
            transaction: transaction
        });

        let createUser = 0;


        if (checkUser) {
            data.dataValues.userActiveStaus = checkUser.dataValues.isActive

            createUser = 1;
        }

        const personalDetail = await model.lms_emp_personal_detail.findOne({
            where: {
                employeeCode: data.dataValues.employeeCode
            },
            include: [

                {
                    model: model.lms_postoffice_details,
                    as: 'poDetails',
                    attributes: [],
                },
                {
                    model: model.lms_postoffice_details,
                    as: 'postDetails',
                    attributes: [],
                },
                {
                    model: model.lms_location_master,
                    as: 'getCountryDetails',
                    attributes: [],
                },
                {
                    model: model.lms_location_master,
                    as: 'getStateDetails',
                    attributes: [],
                },
                {
                    model: model.lms_location_master,
                    as: 'getTalukDetail',
                    attributes: [],
                },
                {
                    model: model.lms_location_master,
                    as: 'getDistDetails',
                    attributes: [],
                },



            ],
            attributes: {
                include: [
                    [sequelize.col("poDetails.postOffice"), "postofficeName"],
                    [sequelize.col("postDetails.postOffice"), "respostofficeName"],
                    [sequelize.col("getCountryDetails.applicationCodeDesc"), "countryName"],
                    [sequelize.col("getStateDetails.applicationCodeDesc"), "stateName"],
                    [sequelize.col("getTalukDetail.applicationCodeDesc"), "talukName"],
                    [sequelize.col("getDistDetails.applicationCodeDesc"), "districtName"],
                    [sequelize.col("getStateDetails.applicationCodeDesc"), "resstateName"],
                    [sequelize.col("getCountryDetails.applicationCodeDesc"), "rescountryName"],
                    [sequelize.col("getDistDetails.applicationCodeDesc"), "resdistrictName"],


                ]
            },
            transaction: transaction
        })

        const familyDetail = await model.lms_emp_family_details.findAll({
            where: {
                employeeId: data.dataValues.employeeId
            },
            transaction: transaction
        })
        const eduDetail = await model.lms_emp_education.findAll({
            where: {
                employeeId: data.dataValues.employeeId
            },
            transaction: transaction
        })
        const courseDetail = await model.lms_tutor_subject_link.findAll({
            where: {
                employeeId: data.dataValues.employeeId
            },
            transaction: transaction
        })
        const courseStudentDetail = await model.lms_student_subject_link.findAll({
            where: {
                studentId: data.dataValues.stdRegnId
            },
            transaction: transaction
        })
        const jobDetail = await model.lms_emp_job_details.findAll({
            where: {
                employeeId: data.dataValues.employeeId
            },
            transaction: transaction
        })
        const suspentionDetail = await model.lms_emp_suspension_details.findAll({
            where: {
                employeeId: data.dataValues.employeeId
            },
            transaction: transaction
        })
        let feeLinkDetails = await model.lms_fee_student_link_header.findAll({
            where: {
                studentId: data.dataValues.stdRegnId
            },
            include: [
                {
                    model: model.lms_fee_package_header,
                    as: "getpackageName",
                    required: false,
                    attributes: [],
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("getpackageName.packageName"), "packageName"],
                    [sequelize.col("getpackageName.academicYear"), "academicYear"]
                ]
            },
            transaction: transaction
        })
        // const bankDetail = await model.lms_emp_bank_details.findAll({
        //     where: {
        //         employeeCode: data.dataValues.employeeCode
        //     },
        //     transaction: transaction
        // })
        // const erDetail = await model.lms_emp_ercodewise.findAll({
        //     where: {
        //         empCode: data.dataValues.employeeCode
        //     },
        //     include: [
        //         {
        //             model: model.lms_application_codes,
        //             as: "getErDescriptionValue",
        //             attributes: []
        //         }
        //     ],
        //     attributes: {
        //         include: [
        //             [Sequelize.col("getErDescriptionValue.applicationCodeDesc"), "erDescriptionValue"]
        //         ]
        //     },
        //     transaction: transaction
        // })
        // const marketingAllowDetail = await model.lms_emp_allowance.findAll({
        //     where: {
        //         employeeCode: data.dataValues.employeeCode
        //     },
        //     transaction: transaction
        // })
        // const fixDetail = await model.lms_emp_fixed_deducion.findAll({
        //     where: {
        //         employeeCode: data.dataValues.employeeCode
        //     },
        //     transaction: transaction
        // })
        // const authDetail = await model.lms_emp_authorization.findAll({
        //     where: {
        //         employeeCode: data.dataValues.employeeCode
        //     },
        //     include: [
        //         {
        //             model: model.lms_emp_master,
        //             as: "getName",
        //             attributes: []
        //         }
        //     ],
        //     attributes: {
        //         include: [
        //             [Sequelize.col("getName.displayName"), "employeeName"]
        //         ]
        //     },
        //     transaction: transaction
        // })

        // data.dataValues.fileDetails = fileDetails
        data.dataValues.personalDetail = personalDetail
        data.dataValues.familyDetail = familyDetail
        data.dataValues.eduDetail = eduDetail
        data.dataValues.jobDetail = jobDetail
        data.dataValues.suspentionDetail = suspentionDetail
        data.dataValues.courseDetail = courseDetail
        data.dataValues.courseStudentDetail = courseStudentDetail
        data.dataValues.createUser = createUser;
        data.dataValues.feeLinkDetails = feeLinkDetails
        // data.dataValues.bankDetail = bankDetail
        // data.dataValues.erDetail = erDetail
        // data.dataValues.marketingAllowDetail = marketingAllowDetail
        // data.dataValues.fixDetail = fixDetail
        // data.dataValues.authDetail = authDetail


        if (!data) return res.status(200).json({ status: 400, message: 'hrmemployeemaster data not found, please try again. ' });
        await transaction.commit();
        return res.status(httpStatus.OK).json({ error: false, type: 'success', result: data }).end();
    }

    catch (error) {
        // console.log(error)
        // next(error)
        await transaction.rollback();
        return res.status(200).json({ error: true, message: error.toString() })
        // await sendErrorMessageAndLogIt(['find', 'failed', 'employee by ID.'], error, __filename, res, req)
    }
}
exports.lmsemployeemasterupdatetable = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });
        const validate = await updateemployeeInfo.validateAsync(req.body);

        if (validate.createUser == 1) {

            const { encPassword, hashedPassword, randomPass } = await GENERATE_RANDOM_PASSWORD_HASH()
            const password = randomPass

            if (validate.userType === "R0002") {
                validate.userName = `${validate.employeeId}@employee`
            } else {
                validate.userName = `${validate.employeeId}@student`
            }



            const createUsers = await model.lms_user.create({
                loginId: validate.employeeId,
                organizationId: validate.organizationId,
                groupId: validate.groupId,
                institutionId: validate.institutionId,
                firstName: validate.firstName,
                displayName: validate.displayName,
                SecondName: validate.middleName,
                userName: validate.userName,
                email: validate.emailId,
                mobileNumber: validate.mobileNumber,
                dateOfBirth: validate.dateOfBirth,
                addressline1: validate.addressline1,
                country: validate.country,
                state: validate.state,
                city: validate.city,
                userType: validate.userType,
                pincode: validate.pincode,
                uanNumber: validate.uanNumber,
                department: validate.currentDepartment,
                employeeId: validate.employeeId,
                // role: roleId ? roleId.id : 0,
                //     userType: '21793',
                // roleTypeId: roleTypeId ? roleTypeId.id : 0,
                password: encPassword,
                terminalId: terminalId,
                gender: validate.sex,
                // uuid,
                formCode: validate.formCode,
                encryptedPassword: hashedPassword,
                // userType: userTypeId,
                // userSignature: validate.userSignature,
                // userSignatureBase64: validate.userSignature,
                userId: validate.userId
            }, {
                transaction
            });


            let resetLink = `${validate.url}${config.PASSWORD_RESET_SCREEN_PATH}?token=${encPassword}`

            let mailData = {
                empName: validate.displayName,
                email: validate.emailId,
                userName: validate.userName,
                password,
                empCode: validate.employeeCode,
                link: resetLink,
                siteLink: `${validate.url}${config.PASSWORD_RESET_SCREEN_PATH}`
            }

            let sendMail = await EMP_REGISTRATION_MAIL(mailData)

            if (!sendMail) {
                // await fnRollback(transaction)
                // return res.status(200).json({error: true, message: "Unable to send Mail"})
                // console.log("Could not sent mail", sendMail);
            }
        }
        const updateemployeemaster = await model.lms_emp_master.update({
            groupId: validate.groupId, organizationId: validate.organizationId, institutionId: validate.institutionId,
            employeeCode: validate.employeeCode, biometricCode: validate.biometricCode,
            firstName: validate.firstName,
            middleName: validate.middleName,
            lastName: validate.lastName,
            displayName: validate.displayName,
            employeeImage: validate.employeeImage,
            mobileNumber: validate.mobileNumber,
            probationPeriod: validate.probationPeriod, probationaryExpiryDate: validate.probationaryExpiryDate,
            employmentType: validate.employeeType, contractPeriod: validate.contractPeriod,
            contractExpiryDate: validate.contractExpiryDate, employeeGroup: validate.employeeGroup, physicallyHandicapped: validate.physicallyHandicapped,
            pfApplicable: validate.pfApplicable, pfNumber: validate.pfNumber, attendanceApplicable: validate.attendanceApplicable,
            dateOfBirth: validate.dateOfBirth, sex: validate.sex,
            dateOfLeaving: validate.dateOfLeaving, actuallyConfirmation: validate.actuallyConfirmation, noticePeriod: validate.noticePeriod,
            dateOfResignation: validate.dateOfResignation, dateOfTermination: validate.dateOfTermination, currentDepartment: validate.currentDepartment,
            currentDesignation: validate.currentDesignation, totalCtc: validate.totalCtc,
            payCategory: validate.payCategory, emailId: validate.emailId, leaveCategory: validate.leaveCategory,
            panNumber: validate.panNumber, locationPosted: validate.locationPosted, medicalCheckCategory: validate.medicalCheckCategory,
            medicalCheckStatus: validate.medicalCheckStatus, exemptId: validate.exemptId, uidNumber: validate.uidNumber,
            pfRestrictedTo: validate.restrictedTo, esiNumber: validate.esiNumber, formName: validate.formName,
            userId: validate.userId, terminalId: terminalId, esiApplicable: validate.esiApplicable, lwfApplicable: validate.lwfApplicable,
            previousDepartment: validate.previousDepartment,
            previousDesignation: validate.previousDesignation,
            previousEmpCode: validate.previousEmpCode,
            idProofType: validate.idProofType,
            idProofNo: validate.idProofNo,
            stdRegnId: validate.stdRegnId
        }, {
            where: {
                [Op.and]: [

                    { employeeCode: validate.employeeCode },
                    { id: validate.id }

                ]
            },
            transaction: transaction,
        });

        // await model.lms_emp_leave_process.destroy({
        //     // isActive:0,isDeleted:1,
        //     where: {
        //         employeeCode: validate.employeeCode
        //     },
        //     transaction: transaction
        // });
        // const leaveCategories = await model.lms_emp_leave_category.findAll({
        //     where: {
        //         leaveCategory: validate.leaveCategory,
        //     },
        // });
        // for (const leaveCategory of leaveCategories) {
        //     const leaveCode = leaveCategory.leaveType;
        //     const noOfLeaves = leaveCategory.numberOfDays;
        //     await model.lms_emp_leave_process.create(
        //         {
        //             groupId: validate.groupId,
        //             organizationId: validate.organizationId,
        //             institutionId: validate.institutionId,
        //             leaveCode,
        //             noOfLeaves,
        //             balanceLeave: noOfLeaves,
        //             employeeCode: validate.employeeCode,
        //             employeeType: validate.employeeType,

        //         },
        //         {
        //             where: {
        //                 employeeCode: validate.employeeCode,
        //             },
        //             transaction: transaction,
        //         }
        //     );

        // }
        await transaction.commit();
        return res.status(200).json({
            error: false,
            message: "Updated Successfully",
            result: updateemployeemaster
        });
    }
    catch (error) {
        // next(error)
        await transaction.rollback();
        next(error)
        //  await sendErrorMessageAndLogIt(['update', 'failed', 'employee master.'], error, __filename, res, req)
    }
}
exports.createlmsemployeepersonaldetail = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        const validate = await personalDetails.validateAsync(req.body)
        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res || ""
        });
        const Data = await EMPLOYEE_MASTER_ADD({
            organizationId: validate.organizationId, institutionId: validate.institutionId, groupId: validate.groupId,
            employeeId: validate.employeeId, employeeCode: validate.employeeCode, bloodGroup: validate.bloodGroup,
            dateOfBirth: validate.dateOfBirth, religion: validate.religion, motherTongue: validate.motherTongue,
            parmanentCountry: validate.parmanentCountry, permanentdistrict: validate.permanentdistrict,
            permanentPostOffice: validate.permanentPostOffice,
            parmanentPincode: validate.parmanentPincode,
            parmanentstate: validate.parmanentstate,
            permanentTaluk: validate.permanentTaluk,
            permanentAddress: validate.permanentAddress,
            checkAddress: validate.checkAddress,
            age: validate.age,
            formCode: validate.formCode,
            emergencyContactPerson: validate.emergencyContactPerson,
            emergencyContactNumber: validate.emergencyContactNumber,
            relation: validate.relation,
            resDistrict: validate.resDistrict,
            district: validate.district,
            contactPerson: validate.contactPerson, contactNumber: validate.contactNumber, caste: validate.caste,
            passportNumber: validate.passportNumber, dateOfIssue: validate.dateOfIssue, dateOfExpiry: validate.dateOfExpiry,
            placeIssued: validate.placeIssued, address: validate.address, city: validate.taluk, isResAddSameAsPermanentAdd: validate.isResAddSameAsPermanentAdd,
            // taluk:validate.taluk 
            state: validate.state, country: validate.country, resAddress: validate.resAddress,
            resCity: validate.resTaluk, resState: validate.resState, resCountry: validate.resCountry, postOffice: validate.postOffice, resPostOffice: validate.resPostOffice,
            userId: validate.userId, terminalId: terminalId, pinCode: validate.pinCode, resPinCode: validate.resPinCode
        }, transaction)
        if (!Data) {
            await transaction.rollback();
            return res.status(200).json({ error: true, message: 'failed successfully', result: Data })

        }
        await transaction.commit();
        return res.status(200).json({ error: false, message: 'created successfully', result: Data })
    }
    catch (error) {
        // console.log(error)
        await transaction.rollback();
        next(error)
        // await sendErrorMessageAndLogIt(['create', 'failed', 'employee personal detail.'], error, __filename, res, req)
    }
}
// exports.hrmemployeepersonaldetailDataAll = async (req, res, next) => {
//      const transaction = await sequelizeTransaction()
//     try {
//         let { page } = req.body;

//         let data;
//         const count = await model.lms_emp_personal_detail.count({});
//         if (!page) {
//             data = await model.lms_emp_personal_detail.findAll({});
//         } else {
//             const limit = 10;
//             const offset = (page - 1) * limit;
//             data = await model.lms_emp_personal_detail.findAll({
//                 limit,
//                 offset
//             });
//         }
//          await transaction.commit();
//         return res.status(200).json({
//             error: false,
//             pageCount: count,
//             result: data
//         });
//         // const Data = await model.hrmemployeepersonaldetail.findAll()
//         // if (!Data) return res.status(200).json({ status: 400, message: "personal details of employees isn't in the database" })
//         // res.status(httpStatus.OK).json({ error: false, type: 'success', message: 'able to get the personal details', result: Data }).end();
//     }
//     catch (error) {
//         // next(error)
//        await transaction.rollback();
//         await sendErrorMessageAndLogIt(['find', 'failed', 'all employee personal detail data.'], error, __filename, res, req)
//     }
// }
// exports.hrmemployeepersonaldetailgetbyId = async (req, res, next) => {
//      const transaction = await sequelizeTransaction()
//     try {
//         const Data = await model.lms_emp_personal_detail.findOne({
//             where: {
//                 id: req.body.id
//             }
//         });
//         if (!Data) return res.status(200).json({ status: 400, message: "personal details not found" });
//           await transaction.commit();
//         return res.status(httpStatus.OK).json({ error: false, type: 'success', result: Data }).end();
//     }
//     catch (error) {
//         // next(error)
//         await transaction.rollback();
//         await sendErrorMessageAndLogIt(['find', 'failed', 'employee personal detail by ID.'], error, __filename, res, req)
//     }
// }
exports.lmsemployeepersonaldetailUpdatetable = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        const validate = await personalDetails.validateAsync(req.body);
        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });

        const data = await model.lms_emp_personal_detail.findOne({ where: { id: validate.id } })


        if (!data) res.status(200).json({ error: false, message: "Data Not Found" })

        const updateemployeepersonaldetail = await model.lms_emp_personal_detail.update({
            organizationId: validate.organizationId, institutionId: validate.institutionId, groupId: validate.groupId,
            employeeId: validate.employeeId, employeeCode: validate.employeeCode, bloodGroup: validate.bloodGroup,
            dateOfBirth: validate.dateOfBirth, religion: validate.religion, motherTongue: validate.motherTongue,
            contactPerson: validate.contactPerson, contactNumber: validate.contactNumber, caste: validate.caste,
            passportNumber: validate.passportNumber, dateOfIssue: validate.dateOfIssueValue, dateOfExpiry: validate.dateOfExpiry,
            placeIssued: validate.placeIssued, address: validate.address, city: validate.taluk, isResAddSameAsPermanentAdd: validate.isResAddSameAsPermanentAdd,
            state: validate.state, country: validate.country, resAddress: validate.resAddress,
            emergencyContactPerson: validate.emergencyContactPerson,
            emergencyContactNumber: validate.emergencyContactNumber,
            relation: validate.relation,
            resDistrict: validate.resDistrict,
            checkAddress: validate.checkAddress,
            district: validate.district,
            permanentAddress: validate.permanentAddress,
            resCity: validate.resTaluk, resState: validate.resState, resCountry: validate.resCountry, postOffice: validate.postOffice, resPostOffice: validate.resPostOffice,
            userId: validate.userId, terminalId: terminalId, formName: validate.formName, pinCode: validate.pinCode, resPinCode: validate.resPinCode
        }, {
            where: { id: validate.id }
        });
        await transaction.commit();
        return res.status(200).json({
            error: false,
            message: "Updated Successfully",
            result: updateemployeepersonaldetail
        })
    }
    catch (error) {
        await transaction.rollback();
        next(error)
    }
}
exports.lmsempeducationcreate = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        const validate = await education.validateAsync(req.body)
        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });

        const data = [];
        for (let i = 0; i < validate.children.length; i++) {
            data[i] = await model.lms_emp_education.create({
                organizationId: validate.organizationId,
                institutionId: validate.institutionId,
                groupId: validate.groupId,
                employeeId: validate.employeeId,
                educationLevel: validate.children[i].educationLevel,
                discipline: validate.children[i].discipline,
                institution: validate.children[i].institution,
                university: validate.children[i].university,
                percentage: validate.children[i].percentage,
                grade: validate.children[i].grade,
                certificateId: validate.children[i].certificateId,
                yearOfPassing: validate.children[i].yearOfPassing,
                uniqueIdentifier: validate.children[i].KMC,
                status: validate.children[i].educationStatus,
                userId: validate.userId,
                terminalId: terminalId,
                formCode: validate.formCode
            })
        }
        await transaction.commit();
        return res.status(httpStatus.OK).json({ error: false, type: 'success', message: "Created SuccessFully", result: data }).end();
    }
    catch (error) {
        // console.log(error)
        // next(error)
        await transaction.rollback();
        // await sendErrorMessageAndLogIt(['create', 'failed', 'employee education.'], error, __filename, res, req)
    }
}

exports.inActiveEmpEducationInfo = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        const { organizationId, groupId, institutionId, employeeId, id, isActive, isDeleted } = req.body;

        let findIfExist = await model.lms_emp_education.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { employeeId },
                    { id },
                ]
            },
            transaction
        })
        if (!findIfExist) {
            await transaction.rollback()
            return res.status(200).json({
                error: true,
                message: "Details not found"
            })
        } else {
            let update = await model.lms_emp_education.update({
                isActive, isDeleted
            }, {
                where: {
                    [Op.and]: [
                        { organizationId },
                        { groupId },
                        { institutionId },
                        { employeeId },
                        { id },
                    ]
                },
                transaction
            })
            await transaction.commit()
            return res.status(200).json({
                error: false,
                message: "Education Info Updated",
                result: update
            })
        }

    }
    catch (error) {
        await transaction.rollback()
        next(error)
    }
}
// exports.gethrmempeducationdataall = async (req, res, next) => {
//     const transaction = await sequelizeTransaction()
//     try {
//         let { page } = req.body;

//         let data;
//         const count = await model.lms_emp_education.count({});
//         if (!page) {
//             data = await model.lms_emp_education.findAll({});
//         } else {
//             const limit = 10;
//             const offset = (page - 1) * limit;
//             data = await model.lms_emp_education.findAll({
//                 limit,
//                 offset
//             });
//         }
//          await transaction.commit();
//         return res.status(200).json({
//             error: false,
//             pageCount: count,
//             result: data
//         });
//         // const Data = await model.hrmempeducation.findAll({})
//         // if (!Data) return res.status(200).json({ status: 400, message: "hrmempeducation data not found" });
//         // res.status(httpStatus.OK).json({ error: false, type: 'success', result: Data }).end();
//     }
//     catch (error) {
//         // next(error)
//         await transaction.rollback();
//         await sendErrorMessageAndLogIt(['find', 'failed', 'all employee education data.'], error, __filename, res, req)
//     }
// }
// exports.gethrmempeducationdatabyid = async (req, res, next) => {
//     const transaction = await sequelizeTransaction()
//     try {
//         const Data = await model.lms_emp_education.findOne({
//             where: {
//                 id: req.body.id
//             }
//         });
//         if (!Data) return res.status(200).json({ status: 400, message: "data not found" });
//          await transaction.commit();
//         return res.status(httpStatus.OK).json({ error: false, type: 'success', result: Data }).end();
//     }
//     catch (error) {
//         //        next(error)
//          await transaction.rollback();
//         await sendErrorMessageAndLogIt(['find', 'failed', 'Emp Education Data by ID.'], error, __filename, res, req)

//     }
// }
exports.updatelmsEmpEducation = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        const validate = await updateeducation.validateAsync(req.body)
        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });

        let Data = []

        for (let i = 0; i < validate.children.length; i++) {

            if (validate.children[i].id) {
                Data[i] = await model.lms_emp_education.update({
                    organizationId: validate.organizationId,
                    institutionId: validate.institutionId,
                    groupId: validate.groupId,
                    employeeId: validate.employeeId,
                    educationLevel: validate.children[i].educationLevel,
                    discipline: validate.children[i].discipline,
                    institution: validate.children[i].institution,
                    university: validate.children[i].university,
                    percentage: validate.children[i].percentage,
                    uniqueIdentifier: validate.children[i].KMC,
                    grade: validate.children[i].grade,
                    certificateId: validate.children[i].certificateId,
                    status: validate.children[i].educationStatus,
                    yearOfPassing: validate.children[i].yearOfPassing,
                    userId: validate.userId,
                    terminalId: terminalId,
                    formName: validate.formName,

                }, {
                    where: { id: validate.children[i].id },
                    transaction
                })
            } else {

                Data[i] = await model.lms_emp_education.create({
                    organizationId: validate.organizationId,
                    institutionId: validate.institutionId,
                    groupId: validate.groupId,
                    employeeId: validate.employeeId,
                    educationLevel: validate.children[i].educationLevel,
                    discipline: validate.children[i].discipline,
                    institution: validate.children[i].institution,
                    university: validate.children[i].university,
                    uniqueIdentifier: validate.children[i].KMC,
                    percentage: validate.children[i].percentage,
                    yearOfPassing: validate.children[i].yearOfPassing,
                    grade: validate.children[i].grade,
                    certificateId: validate.children[i].certificateId,
                    status: validate.children[i].educationStatus,
                    userId: validate.userId,
                    terminalId: terminalId,
                    formName: validate.formName,

                }, {
                    transaction
                })
            }
        }
        await transaction.commit();
        return res.status(200).json({
            error: false,
            message: "Education info updated",
            result: Data
        })
    }
    catch (error) {
        // console.log(error)
        await transaction.rollback();
        next(error)
        // await sendErrorMessageAndLogIt(['update', 'failed', 'employee education.'], error, __filename, res, req)
    }
}


exports.inActiveFamilyDetails = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        const { organizationId, groupId, institutionId, employeeId, serialNumber, relationshipCode, isActive, isDeleted } = req.body

        let findIfExist = await model.lms_emp_family_details.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { employeeId },
                    { serialNumber },
                    { relationshipCode }
                ]
            },
            transaction
        })

        if (!findIfExist) {
            await transaction.rollback()
            return res.status(200).json({
                error: true,
                message: "Details not found"
            })
        } else {

            let update = await model.lms_emp_family_details.update({
                isActive, isDeleted
            }, {
                where: {
                    [Op.and]: [
                        { organizationId },
                        { groupId },
                        { institutionId },
                        { employeeId },
                        { serialNumber },
                        { relationshipCode }
                    ]
                },
                transaction
            })
            await transaction.commit()
            return res.status(200).json({
                error: false,
                message: "Family details updated",
                result: update
            })
        }

    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}


exports.createlmsempfamilydetails = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        const validate = await family.validateAsync(req.body);
        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });

        const familyDetail = [];
        for (let i = 0; i < validate.children.length; i++) {


            let generateSerialNumber = await model.lms_emp_family_details.findOne({
                where: {
                    employeeId: validate.employeeId
                },
                raw: true,
                order: [
                    ["serialNumber", "DESC"]
                ],
                attributes: ["serialNumber"]
            })


            let latestId = generateSerialNumber?.serialNumber ? generateSerialNumber?.serialNumber + 1 : 1

            familyDetail[i] = await model.lms_emp_family_details.create({
                organizationId: validate.organizationId,
                institutionId: validate.institutionId,
                groupId: validate.groupId,
                employeeId: validate.employeeId,
                serialNumber: latestId,
                formCode: validate.formCode,
                spouseName: validate.spouseName,
                maritalStatus: validate.children[i].maritalStatus,
                relationshipCode: validate.children[i].relationshipCode,
                relationName: validate.children[i].relationName,
                dateOfBirth: validate.children[i].dateOfBirth,
                sex: validate.children[i].sex,
                emailId: validate.children[i].emailId,
                mobileNumber: validate.children[i].mobileNumber,
                pfPercentage: validate.children[i].pfPercentage,
                status: validate.children[i].status,
                userId: validate.userId,
                terminalId: terminalId,
                formName: validate.formName
            })
        }
        await transaction.commit();
        return res.status(httpStatus.OK).json({ error: false, type: 'success', message: "Family details created successfully", result: familyDetail }).end();
    }
    catch (error) {
        // next(error)
        await transaction.rollback();
        return res.status(200).json({ error: true, message: error.toString() })
        // await sendErrorMessageAndLogIt(['create', 'failed', 'employee family details.'], error, __filename, res, req)
    }
}

// exports.getempfamilydetail = async (req, res, next) => {
//     const transaction = await sequelizeTransaction()
//     try {
//         let { page } = req.body;

//         let data;
//         const count = await model.lms_emp_family_details.count({});
//         if (!page) {
//             data = await model.lms_emp_family_details.findAll({});
//         } else {
//             const limit = 10;
//             const offset = (page - 1) * limit;
//             data = await model.lms_emp_family_details.findAll({
//                 limit,
//                 offset
//             });
//         }
//          await transaction.commit();
//         return res.status(200).json({
//             error: false,
//             pageCount: count,
//             result: data
//         });
//         // const data = await model.hrmempfamilydetails.findAll({});
//         // if (!data) return res.status(200).json({ status: 400, message: "family data is not found" });
//         // res.status(httpStatus.OK).json({ error: false, type: 'success', result: data }).end();
//     }
//     catch (error) {
//         // next(error)
//         await transaction.rollback();
//         await sendErrorMessageAndLogIt(['find', 'failed', 'all employee family details.'], error, __filename, res, req)
//     }
// }

// exports.familydetailbyid = async (req, res, next) => {
//    const transaction = await sequelizeTransaction()
//     try {
//         const Data = await model.lms_emp_family_details.findOne({
//             where: {
//                 id: req.body.id
//             }
//         });
//          await transaction.commit();
//         return res.status(httpStatus.OK).json({ error: false, type: 'success', result: Data }).end();
//     }
//     catch (error) {
//         // next(error)
//          await transaction.rollback();
//         await sendErrorMessageAndLogIt(['find', 'failed', 'employee family details by ID.'], error, __filename, res, req)
//     }
// }

exports.updateempfamilydetail = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        const validate = await family.validateAsync(req.body)
        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });

        const familyDetailUpdate = [];
        for (let i = 0; i < validate.children.length; i++) {

            if (validate.children[i].id) {
                familyDetailUpdate[i] = await model.lms_emp_family_details.update({
                    employeeId: validate.employeeId,
                    spouseName: validate.spouseName,
                    maritalStatus: validate.children[i].maritalStatus,
                    relationshipCode: validate.children[i].relationshipCode,
                    relationName: validate.children[i].relationName,
                    dateOfBirth: validate.children[i].dateOfBirth,
                    sex: validate.children[i].sex,
                    emailId:validate.children[i].emailId,
                    mobileNumber:validate.children[i].mobileNumber,
                    pfPercentage: validate.children[i].pfPercentage,
                    status: validate.children[i].status,
                    terminalId
                }, {
                    where: {
                        id: validate.children[i].id
                    }
                })
            } else {
                let generateSerialNumber = await model.lms_emp_family_details.findOne({
                    where: {
                        employeeId: validate.employeeId
                    },
                    raw: true,
                    order: [
                        ["serialNumber", "DESC"]
                    ],
                    attributes: ["serialNumber"]
                })


                let latestId = generateSerialNumber?.serialNumber ? generateSerialNumber?.serialNumber + 1 : 1
                familyDetailUpdate[i] = await model.lms_emp_family_details.create({
                    organizationId: validate.organizationId,
                    institutionId: validate.institutionId,
                    groupId: validate.groupId,
                    userId: validate.userId,
                    employeeId: validate.employeeId,
                    spouseName: validate.spouseName,
                    maritalStatus: validate.children[i].maritalStatus,
                    relationshipCode: validate.children[i].relationshipCode,
                    relationName: validate.children[i].relationName,
                    dateOfBirth: validate.children[i].dateOfBirth,
                    sex: validate.children[i].sex,
                    pfPercentage: validate.children[i].pfPercentage,
                    status: validate.children[i].status,
                    serialNumber: latestId,
                    formCode: validate.formCode,
                    terminalId
                })
            }


        }
        await transaction.commit();
        return res.status(200).json({
            error: false,
            message: "Family Details is Updated",
            result: familyDetailUpdate
        });

    }
    catch (error) {
        // next(error)
        await transaction.rollback();
        next(error)
        // await sendErrorMessageAndLogIt(['update', 'failed', 'employee family detail.'], error, __filename, res, req)
    }
}
// const { sequelizeTransaction } = require('./path/to/sequelizeTransaction');
// const { getRemoteAddres } = require('./path/to/getRemoteAddres');
// const model = require('./path/to/model');
// const httpStatus = require('http-status');
const Joi = require('joi');

exports.createlmsempjobdetails = async (req, res) => {
    const transaction = await sequelizeTransaction();

    try {
        const validate = await jobDetails.validateAsync(req.body);

        // Get terminalId from remote address
        let terminalId;
        await getRemoteAddres(req).then((remoteAddress) => {
            terminalId = remoteAddress;
        });

        const data = [];



        // console.log(generateSerialNumber, "latestId")
        // let latestIForJob = generateSerialNumber?.serialNo ? generateSerialNumber?.serialNo + 1 : 1;
        // console.log(latestId)
        // let find = await model.lms_emp_job_details.findOne({
        //     where: {
        //         [Op.and]: [
        //             { organizationId: validate.organizationId },
        //             { groupId: validate.groupId },
        //             { institutionId: validate.institutionId },
        //             { employeeId: validate.employeeId }
        //         ],
        //     },
        //     raw: true,
        //     order: [
        //         ["id", "DESC"]
        //     ],
        //     attributes: ["serialNo"]
        // })

        // let baseSerialNumber = find?.serialNo ? find?.serialNo + 1 : 1



        for (let i = 0; i < validate.children.length; i++) {
            let generateSerialNumber = await model.lms_emp_job_details.findOne({
                where: {
                    employeeId: validate.employeeId
                },
                transaction,
                raw: true,
                order: [
                    ["serialNo", "DESC"]
                ],
                attributes: ["serialNo"]
            })

            let latestIForJob = generateSerialNumber?.serialNo ? generateSerialNumber?.serialNo + 1 : 1;

            const jobDetailsData = {
                organizationId: validate.organizationId,
                institutionId: validate.institutionId,
                groupId: validate.groupId,
                fromDate: validate.children[i].fromDate,
                toDate: validate.children[i].toDate,
                employeeId: validate.employeeId,
                serialNo: latestIForJob,
                departmentCode: validate.children[i].departmentCode,
                designationCode: validate.children[i].designationCode,
                companyName: validate.children[i].companyName,
                experienceMonths: validate.children[i].experienceMonths,
                status: validate.children[i].jobStatus,
                userId: validate.userId,
                formCode: validate.formCode,
                terminalId: terminalId,
            };

            // Ensure that model.lms_emp_job_details is defined
            if (model.lms_emp_job_details) {
                const createdJobDetail = await model.lms_emp_job_details.create(jobDetailsData, { transaction });
                data.push(createdJobDetail);
            } else {
                throw new Error('Model "lms_emp_job_details" is not defined.');
            }
        }

        // Commit the transaction
        await transaction.commit();

        // Return success response
        return res.status(httpStatus.OK).json({
            error: false,
            type: 'success',
            message: 'created successfully',
            result: data,
        }).end();
    } catch (error) {
        console.error(error);
        // Rollback the transaction in case of an error
        await transaction.rollback();
        return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
            error: true,
            message: error.toString(),
        });
    }
};

exports.inActiveEmpJobDetails = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        const { organizationId, groupId, institutionId, employeeId, id, isActive, isDeleted, serialNo } = req.body;
        let findIfExist = await model.lms_emp_job_details.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { employeeId },
                    { id },
                    { serialNo }
                ]
            },
            transaction
        })
        if (!findIfExist) {
            await transaction.rollback()
            return res.status(200).json({
                error: true,
                message: "Details not found"
            })
        }
        else {
            let update = await model.lms_emp_job_details.update({
                isActive, isDeleted
            }, {
                where: {
                    [Op.and]: [
                        { organizationId },
                        { groupId },
                        { institutionId },
                        { employeeId },
                        { id },
                        { serialNo }
                    ]
                },
                transaction
            })
            await transaction.commit()
            return res.status(200).json({
                error: false,
                message: "Job Info Updated",
                result: update
            })
        }
    } catch (error) {
        await transaction.rollback();
        await sendErrorMessageAndLogIt(['update', 'failed', 'employee job details.'], error, __filename, res, req)
    }
}

exports.updatelmsempjobdetail = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        const validate = await jobDetails.validateAsync(req.body)
        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });

        const data = [];
        for (let i = 0; i < validate.children.length; i++) {

            if (validate.children[i].id) {
                data[i] = await model.lms_emp_job_details.update({
                    employeeId: validate.employeeId,
                    fromDate: validate.children[i].fromDate,
                    toDate: validate.children[i].toDate,
                    departmentCode: validate.children[i].departmentCode,
                    designationCode: validate.children[i].designationCode,
                    experienceMonths: validate.children[i].experienceMonths,
                    companyName: validate.children[i].companyName,
                    status: validate.children[i].status
                }, {
                    where: {
                        id: validate.children[i].id
                    }
                })
            } else {

                let findSerialNumber = await model.lms_emp_job_details.findOne({
                    where: {
                        [Op.and]: [
                            { employeeId: validate.employeeId }
                        ]
                    },
                    raw: true,
                    order: [
                        ["id", "DESC"]
                    ],
                    attributes: ["serialNo"]
                })

                // console.log(findSerialNumber)
                let serialNumber = findSerialNumber?.serialNo ? findSerialNumber?.serialNo + 1 : 1

                data[i] = await model.lms_emp_job_details.create({
                    organizationId: validate.organizationId,
                    institutionId: validate.institutionId,
                    groupId: validate.groupId,
                    userId: validate.userId,
                    employeeId: validate.employeeId,
                    serialNo: serialNumber,
                    fromDate: validate.children[i].fromDate,
                    toDate: validate.children[i].toDate,
                    departmentCode: validate.children[i].departmentCode,
                    designationCode: validate.children[i].designationCode,
                    experienceMonths: validate.children[i].experienceMonths,
                    companyName: validate.children[i].companyName,
                    status: validate.children[i].status,
                    terminalId,
                    formCode: validate.formCode
                })
            }
        }
        await transaction.commit();
        return res.status(200).json({
            error: false,
            message: "Updated Successfully",
            result: data
        })
    }
    catch (error) {
        // console.log(error)
        // next(error)
        await transaction.rollback();
        await sendErrorMessageAndLogIt(['update', 'failed', 'employee job details.'], error, __filename, res, req)
    }
}
exports.createlmsempsuspensiondetails = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        const validate = await suspensionDetails.validateAsync(req.body);
        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });

        const data = [];
        for (let i = 0; i < validate.children.length; i++) {
            data[i] = await model.lms_emp_suspension_details.create({
                organizationId: validate.organizationId,
                institutionId: validate.institutionId,
                groupId: validate.groupId,
                employeeId: validate.employeeId,
                suspensionDate: validate.children[i].suspensionDate,
                noOfDays: validate.children[i].noOfDays,
                revokeDate: validate.children[i].revokeDate,
                suspensionReason: validate.children[i].suspensionReason,
                remarks: validate.children[i].remarks,
                userId: validate.userId,
                formCode: validate.formCode,
                terminalId: terminalId
            }, { transaction })
        }
        await transaction.commit();
        return res.status(httpStatus.OK).json({ error: false, type: 'success', message: "created successfully", result: data }).end();
    }
    catch (error) {
        // console.log(error)
        // next(error)
        await transaction.rollback();
        await sendErrorMessageAndLogIt(['create', 'failed', 'employee suspension details.'], error, __filename, res, req)
    }
}
exports.lmsempsuspensiondetailsUpdate = async (req, res, next) => {
    try {
        const validate = await suspensionDetails.validateAsync(req.body)
        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });

        const data = [];
        for (let i = 0; i < validate.children.length; i++) {
            if (validate.children[i].id) {

                data[i] = await model.lms_emp_suspension_details.update({
                    organizationId: validate.organizationId,
                    institutionId: validate.institutionId,
                    groupId: validate.groupId,
                    employeeId: validate.employeeId,
                    suspensionDate: validate.children[i].suspensionDate,
                    noOfDays: validate.children[i].noOfDays,
                    revokeDate: validate.children[i].revokeDate,
                    suspensionReason: validate.children[i].suspensionReason,
                    remarks: validate.children[i].remarks,
                    userId: validate.userId,
                    formCode: validate.formCode,
                    terminalId: terminalId
                }, {
                    where: { id: validate.children[i].id }
                })
            } else {

                data[i] = await model.lms_emp_suspension_details.create({
                    organizationId: validate.organizationId,
                    institutionId: validate.institutionId,
                    groupId: validate.groupId,
                    employeeId: validate.employeeId,
                    suspensionDate: validate.children[i].suspensionDate,
                    noOfDays: validate.children[i].noOfDays,
                    revokeDate: validate.children[i].revokeDate,
                    suspensionReason: validate.children[i].suspensionReason,
                    remarks: validate.children[i].remarks,
                    userId: validate.userId,
                    formCode: validate.formCode,
                    terminalId: terminalId
                })
            }
        };
        return res.status(200).json({
            error: false,
            message: "Updated Successfully",
            result: data
        });
    }
    catch (error) {

        next(error)
        //  await sendErrorMessageAndLogIt(['update', 'failed', 'employee suspension detail.'], error, __filename, res, req)
    }
}

exports.lmsempsuspensionActiveStatuUpdate = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        const { organizationId, groupId, institutionId, employeeId, id, isActive, isDeleted } = req.body;

        let findIfExist = await model.lms_emp_suspension_details.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { employeeId },
                    { id },
                ]
            },
            transaction
        })
        if (!findIfExist) {
            await transaction.rollback()
            return res.status(200).json({
                error: true,
                message: "Details not found"
            })
        } else {
            let update = await model.lms_emp_suspension_details.update({
                isActive, isDeleted
            }, {
                where: {
                    [Op.and]: [
                        { organizationId },
                        { groupId },
                        { institutionId },
                        { employeeId },
                        { id },
                    ]
                },
                transaction
            })
            await transaction.commit()
            return res.status(200).json({
                error: false,
                message: "suspension details Updated",
                result: update
            })
        }
    } catch (error) {
        // console.log(error)
        await transaction.rollback()
        next(error)
    }
}

exports.checkIfDocumentExist = async (req, res, next) => {
    try {

        const { employeeCode, docName } = req.body

        let find = await model.lms_emp_document_uploded.findOne({
            where: {
                [Op.and]: [
                    { employeeCode },
                    { docName },
                    { isActive: 1 }
                ]
            },
            include: [
                {
                    model: model.lms_application_codes,
                    as: "getDocName",
                    attributes: []
                }
            ],
            attributes: {
                include: [
                    [sequelize.col("getDocName.applicationCodeDesc"), "documentName"]
                ]
            },
            raw: true
        })

        if (find) {
            return res.status(200).json({
                error: true,
                message: `${find.documentName} already uploded`
            })
        } else {
            return res.status(200).json({
                error: false
            })
        }


    } catch (error) {
        next(error)
    }
}

exports.uploadDocs = async (req, res, next) => {
    const transaction = await sequelizeTransaction()

    try {

        let terminalId;
        await getRemoteAddres(req).then((result) => {
            terminalId = result || ""
        });
        const validate = await uploadDocs.validateAsync(req.body)
        let data;

        for (let i = 0; i < validate.childrens.length; i++) {

            if (validate.uploadNew == 1) {

                // console.log("dfgbn")
                let findPreviousDoc = await model.lms_emp_document_uploded.findOne({
                    where: {
                        [Op.and]: [
                            { employeeCode: validate.employeeCode },
                            { docName: validate.documentName },
                            { isActive: 1 }
                        ]
                    },
                    transaction
                })

                if (findPreviousDoc) {
                    let update = await model.lms_emp_document_uploded.update({
                        isActive: 0, isDeleted: 1
                    }, {
                        where: {
                            [Op.and]: [
                                { employeeCode: validate.employeeCode },
                                { docName: validate.documentName },
                                { isActive: 1 }
                            ]
                        },
                        transaction
                    })
                }
            }


            let generateSerialNumber = await model.lms_emp_document_uploded.findOne({
                where: {
                    employeeCode: validate.employeeCode
                },
                raw: true,
                order: [
                    ["serialNumber", "DESC"]
                ],
                attributes: ["serialNumber"]
            })


            let latestId = generateSerialNumber?.serialNumber ? generateSerialNumber?.serialNumber + 1 : 1


            data = await model.lms_emp_document_uploded.create({
                organizationId: validate.organizationId,
                institutionId: validate.institutionId,
                groupId: validate.groupId,
                employeeCode: validate.employeeCode,
                serialNumber: latestId,
                docName: validate.documentName,
                documentType: validate.childrens[i].fileType,
                documentDesc: validate.childrens[i].documentDesc,
                documentName: validate.childrens[i].filePath?.length ? validate.childrens[i].filePath[0] : null,
                formCode: validate.formCode,
                userId: validate.userId,
                terminalId: terminalId,

            },
                {
                    transaction
                })
        }

        await transaction.commit();
        return res.status(200).json({
            error: false,
            message: "Document Uploaded ",
            result: data
        });

    } catch (error) {
        next(error)
        await transaction.rollback();
        // await sendErrorMessageAndLogIt(['find', 'failed', 'List App codes'], error, __filename, res, req)
    }
}
exports.listUploadDocs = async (req, res, next) => {
    try {

        let { organizationId, institutionId, groupId, employeeId, userId, page } = req.body;

        let employeeCode = employeeId ? { employeeCode: employeeId } : undefined

        // console.log(employeeCode)

        const limit = 10;
        const offset = (page - 1) * limit;

        const { count, rows: list } = await model.lms_emp_document_uploded.findAndCountAll({
            // logging:console.log,
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId },
                    employeeCode,
                    { userId },
                    { isActive: 1 }

                ]
            },
            include: [

                {
                    model: model.lms_application_codes,
                    as: 'getDocName',
                    required: false,
                    attributes: [],
                },



            ],
            attributes: {
                include: [
                    [sequelize.col("getDocName.applicationCodeDesc"), "docsName"],

                ]
            },
            order: [
                ["id", "DESC"]

            ],
            limit,
            offset,
        });

        return res.send(
            {
                error: false,
                status: 200,
                message: 'List Of Uploaded Docs .',
                result: list,
                pageCount: count,
            }
        )
    }
    catch (error) {
        next(error)
        // await sendErrorMessageAndLogIt(['find', 'failed', 'List'], error, __filename, res, req)

    }
}
exports.deactiveDocs = async (req, res, next) => {
    try {

        const { id, employeeId } = req.body

        let deleteDocs = await model.lms_emp_document_uploded.update({
            isActive: 0, isDeleted: 1
        }, {
            where: {
                [Op.and]: [
                    { id },
                    { employeeCode: employeeId }
                ]
            }
        })

        return res.status(200).json({
            error: false,
            message: 'Document Deactivated',
            result: deleteDocs
        })

    } catch (error) {
        // next(error)
        await sendErrorMessageAndLogIt(['update', 'failed', 'deactivate leave detail.'], error, __filename, res, req)
    }
}

exports.sendOptForDocumentVerification = async (req, res) => {
    const transaction = await sequelizeTransaction();
    try {
        let { organizationId, institutionId, groupId, employeeCode } = req.body

        let empDetails = await model.lms_emp_education.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId },
                    { employeeCode },
                    { isActive: 1 },
                    { isDeleted: 0 }
                ]
            },
            transaction,
            raw: true,
            attributes: ['id', 'emailId', 'displayName', 'employeeCode', "employeeId", 'documentVerified']
        })

        if (empDetails && empDetails.documentVerified !== 1) {

            let otp = await DOCUMENT_VERIFICATION_OTP({ email: empDetails.emailId, empName: empDetails.displayName, })

            let updateOtp = await model.lms_emp_education.update({
                documentVerified: otp,
            }, {
                where: {
                    id: empDetails.id
                },
                transaction
            })
        } else if (empDetails.documentVerified == 1) {
            throw new Error('Already document verified by the employee! Please contact HR-Department!!')
        } else {
            await transaction.rollback()
            return res.status(200).json({ error: true, message: "Someting went wrong please try again!!", result: empDetails })
        }

        await transaction.commit()
        return res.status(200).json({ error: false, message: "Otp sent Successfully" })

    } catch (error) {
        await transaction.rollback()
        await sendErrorMessageAndLogIt(['find', 'failed', 'List App codes'], error, __filename, res, req)
    }
}
exports.vefyOptForDocumentUpload = async (req, res) => {
    const transaction = await sequelizeTransaction();
    try {
        let { organizationId, institutionId, groupId, employeeCode, verificationOtp } = req.body

        let empDetails = await model.lms_emp_education.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId },
                    { employeeCode },
                    { isActive: 1 },
                    { isDeleted: 0 }
                ]
            },
            transaction,
            raw: true,
            attributes: ['id', 'emailId', 'displayName', 'employeeCode', "employeeId", 'documentVerified']
        })

        if (!empDetails) {
            await transaction.rollback()
            return res.status(200).json({ error: true, message: "Data not found!!", result: empDetails })
        } else if (empDetails.documentVerified == 1) {
            throw new Error('Already document verified by the employee! Please contact HR-Department')
        } else {
            if (empDetails.documentVerified == verificationOtp) {

                let updateOtp = await model.lms_emp_education.update({
                    documentVerified: 1,
                }, {
                    where: {
                        id: empDetails.id
                    },
                    transaction
                })

                await transaction.commit()
                return res.status(200).json({ error: false, message: "Verified Successfully" })
            } else {
                throw new Error('Incorrect OTP entered')
            }
        }
    } catch (error) {
        await transaction.rollback()
        await sendErrorMessageAndLogIt(['find', 'failed', 'List App codes'], error, __filename, res, req)
    }
}

exports.empAuth = async (req, res, next) => {
    const transaction = await sequelizeTransaction()

    try {
        let terminalId;
        await getRemoteAddres(req).then((result) => {
            terminalId = result || "";
        });

        const validate = await createAuth.validateAsync(req.body);

        for (let i = 0; i < validate.childrens.length; i++) {
            const authorizationExists = await model.lms_emp_authorization.findOne({
                where: {
                    employeeCode: validate.employeeCode,
                    authorizationType: validate.childrens[i].authorizationType,
                    role: validate.childrens[i].role,
                },
            });

            if (authorizationExists) {
                return res.send({
                    error: true,
                    message: "Authorization already exists for the same employee, authorization type, and role.",
                });
            }
        }

        const createdAuthorizations = [];

        for (let i = 0; i < validate.childrens.length; i++) {
            const data = await model.lms_emp_authorization.create({
                organizationId: validate.organizationId,
                institutionId: validate.institutionId,
                groupId: validate.groupId,
                employeeCode: validate.employeeCode,
                authorizationType: validate.childrens[i].authorizationType,
                authorizationLevel: validate.childrens[i].authorizationLevel,
                role: validate.childrens[i].role,
                userNames: validate.childrens[i].userNames,
                formName: validate.formName,
                userId: validate.userId,
                terminalId: terminalId,
            }, {
                transaction,
            });

            createdAuthorizations.push(data);
        }

        await transaction.commit();

        return res.status(200).json({
            error: false,
            message: "Created Successfully",
            result: createdAuthorizations,
        });
    } catch (error) {
        await transaction.rollback();
        await sendErrorMessageAndLogIt(['find', 'failed', 'List App codes'], error, __filename, res, req);
    }
};


exports.updateEmpAuth = async (req, res, next) => {
    const transaction = await sequelizeTransaction()

    try {

        let terminalId;
        await getRemoteAddres(req).then((result) => {
            terminalId = result || ""
        });
        const validate = await updateAuth.validateAsync(req.body)
        let data;

        for (let i = 0; i < validate.childrens.length; i++) {
            data = await model.lms_emp_authorization.update({
                organizationId: validate.organizationId,
                institutionId: validate.institutionId,
                groupId: validate.groupId,
                employeeCode: validate.employeeCode,
                authorizationType: validate.childrens[i].authorizationType,
                authorizationLevel: validate.childrens[i].authorizationLevel,
                role: validate.childrens[i].role,
                userNames: validate.childrens[i].userNames,
                id: validate.childrens[i].id,
                formName: validate.formName,
                userId: validate.userId,
                terminalId: terminalId,

            },
                {
                    where: {
                        id: validate.id,
                    }

                }, {
                transaction: transactionHrDB
            })
        }

        await transaction.commit();
        return res.status(200).json({
            error: false,
            message: "Updated SuccessFully",
            result: data
        });

    } catch (error) {
        await transaction.rollback();
        await sendErrorMessageAndLogIt(['find', 'failed', 'List App codes'], error, __filename, res, req)
    }
}
exports.fetchingTheAddressUsingPincode = async (req, res, next) => {
    try {
        let { pincode, postOffice } = req.body;

        let list;
        if (pincode) {
            list = await model.lms_postoffice_details.findAll({
                where: {
                    pinCode: pincode
                }
            });
        } else if (postOffice && pincode) {
            list = await model.lms_postoffice_details.findAll({
                where: {
                    [Op.and]: [
                        { pinCode: pincode },
                        { id: postOffice }
                    ]
                }
            });

            // for (let i of list) {
            //   let taluk = await model.hmssystemcode.findOne({ where: { id: i.dataValues.taluk } });
            //   i.dataValues.talukName = (taluk) ? taluk.dataValues.applicationCodeDesc : null;
            //   let districtName = await model.hmssystemcode.findOne({ where: { id: i.dataValues.districtName } });
            //   i.dataValues.districtNameValue = (districtName) ? districtName.dataValues.applicationCodeDesc : null;
            //   let stateName = await model.hmssystemcode.findOne({ where: { id: i.dataValues.stateName } });
            //   i.dataValues.stateNameValue = (stateName) ? stateName.dataValues.applicationCodeDesc : null;
            //   let country = await model.hmssystemcode.findOne({ where: { id: i.dataValues.country } });
            //   i.dataValues.countryName = (country) ? country.dataValues.applicationCodeDesc : null;
            // }
        }
        else {
            return res.send(
                {
                    status: 200,
                    message: 'Invalid request.'
                }
            )
        }

        if (!list) {
            return res.status(200).json({
                error: true,
                message: "please link the pincode"
            });
        } else {
            for (let i of list) {
                const taluk = await model.lms_application_codes.findOne({ where: { id: i.dataValues.taluk } });
                i.dataValues.talukName = (taluk) ? taluk.dataValues.applicationCodeDesc : null;
                const districtName = await model.lms_application_codes.findOne({ where: { id: i.dataValues.districtName } });
                i.dataValues.districtNameValue = (districtName) ? districtName.dataValues.applicationCodeDesc : null;
                const stateName = await model.lms_application_codes.findOne({ where: { id: i.dataValues.stateName } });
                i.dataValues.stateNameValue = (stateName) ? stateName.dataValues.applicationCodeDesc : null;
                const country = await model.lms_application_codes.findOne({ where: { id: i.dataValues.country } });
                i.dataValues.countryName = (country) ? country.dataValues.applicationCodeDesc : null;
            }
        }

        return res.status(200).json({
            error: false,
            message: "Successfully fetched details",
            result: list
        });

    } catch (error) {
        //next(error);
        await sendErrorMessageAndLogIt(['find', 'failed', 'address using pincode'], error, __filename, res)

    }
}



exports.checkUserName = async (req, res, next) => {
    try {
        const { email, mobileNumber } = req.body;

        if (email && !mobileNumber) {
            const userNameFound = await model.lms_user.findOne({
                where: {
                    email
                }
            });

            return userNameFound
                ?
                res.status(200).json({ error: true, message: "E-mail is already exists...!" })
                :
                res.status(200).json({ error: false, message: "E-mail is not exist...!" });
        } else if (!email && mobileNumber) {
            const userNameFound = await model.lms_user.findOne({
                where: {
                    mobileNumber
                }
            });

            return userNameFound
                ?
                res.status(200).json({ error: true, message: "Mobile Number is already exists...!" })
                :
                res.status(200).json({ error: false, message: "Mobile Number is not exist...!" });
        }
        else {
            const userNameFound = await model.lms_user.findOne({
                where: {
                    [Op.and]: [
                        { mobileNumber },
                        { email }
                    ]

                }
            });

            return userNameFound
                ?
                res.status(200).json({ error: true, message: "Mobile Number or Email is already exists...!" })
                :
                res.status(200).json({ error: false, message: "Mobile Number or Email is not exist...!" });
        }
    } catch (error) {

        await sendErrorMessageAndLogIt(['find', 'failed', 'username.'], error, __filename, res)

        // next(error)

    }
}


//In active user

exports.inActiveUser = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        const { organizationId, groupId, institutionId, id, employeeId, isActive, isDeleted } = req.body

        let findEmployee = await model.lms_emp_master.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { groupId },
                    { institutionId },
                    { id },
                    { employeeId }
                ]
            },
            raw: true,
            transaction
        })

        if (!findEmployee) {
            return res.status(200).json({
                error: false,
                message: "User not found"
            })
        } else {


            let findUser = await model.lms_user.unscoped().findOne({
                where: {
                    loginId: findEmployee.employeeId
                },
                transaction
            })


            if (findUser) {


                let update = await model.lms_user.unscoped().update({
                    isActive, isDeleted
                }, {
                    where: {
                        [Op.and]: [
                            { organizationId },
                            { groupId },
                            { institutionId },
                            { loginId: findEmployee.employeeId }
                        ]
                    },
                    transaction
                })
            }
        }

        await transaction.commit()
        return res.status(200).json({
            error: false,
            message: "User updated successfully"
        })


    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}