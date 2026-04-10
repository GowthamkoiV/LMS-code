const model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;
const { sequelize } = require('../models/index');
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service');
const { user, student, courseDetails, updateCourseDetails } = require('../validation/user.validation');
const { validateAsync } = require('@hapi/joi/lib/base');
const validator = require('validator');
const { getRemoteAddres } = require('../services/utilsServices')
const USER_LOGINID_GENERATION = require('../services/user_loginId_generation')
const Cryptr = require('cryptr');
const getmac = require('getmac');
const moment = require('moment')
const { studentProfile } = require('../services/userAndStudentProfile')
const STUDENT_LOGINID_GENERATION = require('../services/student_loginId_generation')
const XLSX = require("xlsx");
const bcryptjs = require('bcryptjs')
const authService = require("../services/token.service")
const sgMail = require('@sendgrid/mail');
const SEND_GRID_API = process.env.SEND_GRID_API
const secretKeyCryptr = "encodeTheCodeHere"
const bcrypt = require('bcryptjs')
const {
    v1: uuidv1,
    v4: uuidv4,
    validate
} = require('uuid');
const cryptr = new Cryptr(process.env.PASSWORD_ENCRYPT_KEY);
//const cryptoRandomString = require('crypto-random-string');




exports.createUser = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        let { UserType } = req.body

        let terminalId;
        await getRemoteAddres(req).then(function (res) {
            terminalId = res
        });


        const validate = await user.validateAsync(req.body)


        let organizationId = validate.organizationId
        let institutionId = validate.institutionId
        let groupId = validate.groupId



        let loginId = await USER_LOGINID_GENERATION({ organizationId, institutionId, groupId })

        validate.password = Math.random().toString(36).slice(-8);
        const cryptr = new Cryptr(secretKeyCryptr);

        // const encryptedPassword = cryptr.encrypt(validate.password);
        const encryptedPassword = cryptr.encrypt(validate.password);
        const salt = await bcryptjs.genSalt(10)
        const hashedPassword = await bcryptjs.hash(validate.password, salt);
        // validate.password = hashedPassword
        //validate.password = encryptedPassword
        validate.encryptedPassword = encryptedPassword
        validate.loginId = loginId

        if (validate.userType == "tutor") {
            validate.userName = `${validate.userName}@tutor.com`
        } else if (validate.userType == "admin") {
            validate.userName = `${validate.userName}@admin.com`
        }

        const parts = validate.userName.split('@');
        const usernameSplit = parts[0];

        if (!validate.id) {


            let checkEmail = await model.lms_user.findOne({
                where: {
                    email: validate.email
                }
            })

            if (checkEmail) {
                return res.status(200).json({
                    error: true,
                    Message: "Sorry, the email address provided is already registered!"
                })
            }

            let checkUserName = await model.lms_user.findOne({
                where: {
                    userName: usernameSplit
                }
            })

            if (checkUserName) {
                return res.status(200).json({
                    error: true,
                    Message: "Sorry, the userName  provided is already exist!, try another"
                })
            }


            let create = await model.lms_user.create({
                ...validate, terminalId
            }, { transaction })



            if (validate.courseLink.length > 0) {
                for (let i = 0; i < validate.courseLink.length; i++) {

                    if (validate.courseLink.length > 0) {

                        let create = await model.lms_tutor_subject_link.create({
                            ...validate,
                            departmentCode: validate.courseLink[i].departmentCode,
                            courseCode: validate.courseLink[i].courseCode,
                            streamCode: validate.courseLink[i].streamCode,
                            year: validate.courseLink[i].year,
                            semester: validate.courseLink[i].semester,
                            section: validate.courseLink[i].section,
                            subjectCode: validate.courseLink[i].subjectCode,
                            //    ...validate.courseLink[i],
                            terminalId
                        }, { transaction })
                    }
                }

            }

            if (validate.email) {
                sgMail.setApiKey(SEND_GRID_API);
                const msg = {
                    to: validate.email, // Change to your recipient
                    from: 'vykohms@gmail.com', // Change to your verified sender
                    subject: 'Access Information for Learning Management System (LMS)',
                    text: `Dear ${validate.displayName},

                We hope this message finds you well. Below, you'll find the login credentials for your Learning Management System (LMS) account:
                
                Username: ${validate.userName}
                Password: ${validate.password}
                For security reasons, please refrain from sharing these credentials with others. If you have any concerns or need further assistance, feel free to reach out to our support team.
                
                Happy learning!`,

                    // html: `${parentURL}/reset-password/${NEWuuid}`,
                }

                sgMail.send(msg).then((data) => {
                    // console.log(JSON.stringify(data))
                })
                    .catch((error) => {
                        // console.log('This is error', JSON.stringify(error))
                    })
            }


            await transaction.commit()
            return res.status(200).json({
                error: false,
                message: "User registered!"
            })



        } else {
            let update = await model.lms_user.update({
                ...validate, terminalId
            }, {
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { institutionId: validate.institutionId },
                        { groupId: validate.groupId },
                        { id: validate.id }
                    ]
                },
                transaction
            })

            for (let i = 0; i < validate.courseLink.length; i++) {

                if (!validate.courseLink[i].id) {
                    let create = await model.lms_tutor_subject_link.create({
                        ...validate,
                        departmentCode: validate.courseLink[i].departmentCode,
                        courseCode: validate.courseLink[i].courseCode,
                        streamCode: validate.courseLink[i].streamCode,
                        year: validate.courseLink[i].year,
                        semester: validate.courseLink[i].semester,
                        section: validate.courseLink[i].section,
                        subjectCode: validate.courseLink[i].subjectCode,
                        loginId: validate.loginIdVal,
                        terminalId
                    }, transaction)
                } else {

                    let create = await model.lms_tutor_subject_link.update({
                        departmentCode: validate.courseLink[i].departmentCode,
                        courseCode: validate.courseLink[i].courseCode,
                        year: validate.courseLink[i].year,
                        semester: validate.courseLink[i].semester,
                        section: validate.courseLink[i].section,
                        subjectCode: validate.courseLink[i].subjectCode,
                        terminalId
                    }, {
                        where: {
                            [Op.and]: [
                                { organizationId: validate.organizationId },
                                { institutionId: validate.institutionId },
                                { groupId: validate.groupId },
                                { id: validate.courseLink[i].id }
                            ]
                        }
                    },
                        { transaction })
                }
            }

            await transaction.commit()
            return res.status(200).json({
                error: false,
                message: "User details updated!"
            })
        }



    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}

exports.listUser = async (req, res, next) => {
    try {

        const { organizationId, institutionId, groupId, userName, page = 1 } = req.body

        userName = userName ? { userName } : undefined
        let list = await model.lms_user.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId },
                    userName
                ]
            }
        })



        return res.status(200).json({
            error: false,
            result: list
        })

    } catch (error) {
        next(error)
    }
}

exports.userListbyId = async (req, res, next) => {
    try {

        const { organizationId, institutionId, groupId, id } = req.body

        let list = await model.lms_user.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId },
                    { id }
                ]
            },
            raw: true
        })

        let children = await model.lms_tutor_subject_link.findAll({
            where: {

                [Op.and]: [
                    { loginId: list.loginId },
                    { organizationId },
                    { institutionId },
                    { groupId }
                ]
            }
        })

        list.tutorSubjectDetails = children


        return res.status(200).json({
            error: false,
            result: list
        })

    } catch (error) {
        next(error)
    }
}


const GENERAL_COLUMNS = ['id', 'groupId', 'organizationId', 'institutionId', 'formCode', 'terminalId', 'createdAt', 'updatedAt', 'userId', 'isActive', 'isDeleted'];
const studentHeaderRemoveList = [...GENERAL_COLUMNS, "uuid"]
const studentDetailsRemoveList = [...GENERAL_COLUMNS]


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

function fetchEmpAttendanceColumns() {

    let studentHeaderArray = Object.keys(model.lms_student_profile.tableAttributes)
    let studentSubjectDeatils = Object.keys(model.lms_student_subject_link.tableAttributes)

    studentHeaderArray = removeGeneralColumns(studentHeaderArray, studentHeaderRemoveList).map(columnName => "SH-" + columnName);
    studentSubjectDeatils = removeGeneralColumns(studentSubjectDeatils, studentDetailsRemoveList).map(columnName => "SD-" + columnName);


    let completeAttendanceArray = [studentHeaderArray, studentSubjectDeatils]

    completeAttendanceArray = completeAttendanceArray.flat()
    return {
        completeAttendanceArray,
        studentHeaderArray,
        studentSubjectDeatils
    }
}


exports.studentProfileColumns = async (req, res, next) => {
    try {

        let { completeAttendanceArray } = fetchEmpAttendanceColumns()

        return res.send({
            error: false,
            message: "list of columns",
            result: completeAttendanceArray,
            count: completeAttendanceArray.length,
        })


    } catch (error) {
        next(error)
    }
}

exports.studentProfileBulkUpload = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        let { file, organizationId, institutionId, groupId, userId, formCode } = req.body;



        if (!file?.length || !file?.[0]?.files?.[0]) {
            throw new Error("File not recieved!");
        }

        let terminalId
        await getRemoteAddres(req).then(res => {
            terminalId = res
        })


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
            studentHeaderBulkArray = [],
            studentDetailsBulkArray = []


        let generalDataObject = { organizationId, institutionId, groupId, userId, formCode };

        async function addRecordToTable(mainArrayObject, tableColumnArray, tableArray, tableNamePrefix) {
            let newObject = {};


            tableColumnArray.forEach(colName => {
                newObject[colName.replace(tableNamePrefix + "-", "")] = mainArrayObject[colName];
            })

            //   const loginIdDetails=await STUDENT_LOGINID_GENERATION({organizationId,institutionId,groupId});



            Object.assign(newObject, generalDataObject);
            tableArray.push(newObject);


        }

        let {
            studentHeaderArray,
            studentSubjectDeatils,

        } = fetchEmpAttendanceColumns();


        for (let i = 0; i < XL_row_object.length; i++) {
            addRecordToTable(XL_row_object[i], studentHeaderArray, studentHeaderBulkArray, "SH");
            addRecordToTable(XL_row_object[i], studentSubjectDeatils, studentDetailsBulkArray, "SD");

        }


        const loginIdDetails = await STUDENT_LOGINID_GENERATION({ organizationId, institutionId, groupId });


        for (let n = 0; n < studentHeaderBulkArray.length; n++) {

            let checkStudentId = await model.lms_student_profile.findOne({
                where: {
                    [Op.and]: [
                        { studentId: studentHeaderBulkArray[n].studentId }
                    ]
                }
            })

            if (checkStudentId) {
                await transaction.rollback()
                return res.status(200).json({
                    error: true,
                    message: `${studentHeaderBulkArray[n].studentId} already registered`
                })
            }


            const cryptr = new Cryptr(studentHeaderBulkArray[n].password);

            const encryptedPassword = cryptr.encrypt(studentHeaderBulkArray[n].password);





            studentHeaderBulkArray[n].loginId = (loginIdDetails.institutionShortName) + (Number(loginIdDetails.latestId + n))
            studentHeaderBulkArray[n].terminalId = terminalId
            studentHeaderBulkArray[n].userName = `${studentHeaderBulkArray[n].studentId}@student.com`
            studentHeaderBulkArray[n].encryptedPassword = encryptedPassword,
                studentHeaderBulkArray[n].terminalId = terminalId


            if (studentHeaderBulkArray[n].email) {
                sgMail.setApiKey(SEND_GRID_API);
                const msg = {
                    to: studentHeaderBulkArray[n].email, // Change to your recipient
                    from: 'vykohms@gmail.com', // Change to your verified sender
                    subject: 'Access Information for Learning Management System (LMS)',
                    text: `Dear ${studentHeaderBulkArray[n].password.displayName},

                We hope this message finds you well. Below, you'll find the login credentials for your Learning Management System (LMS) account:
                
                Username: ${studentHeaderBulkArray[n].userName}
                Password: ${studentHeaderBulkArray[n].password}
                For security reasons, please refrain from sharing these credentials with others. If you have any concerns or need further assistance, feel free to reach out to our support team.
                
                Happy learning!`,

                    // html: `${parentURL}/reset-password/${NEWuuid}`,
                }

                sgMail.send(msg).then((data) => {
                    // console.log(JSON.stringify(data))
                })
                    .catch((error) => {
                        // console.log('This is error', JSON.stringify(error))
                    })
            }





        }

        for (let m = 0; m < studentDetailsBulkArray.length; m++) {
            studentDetailsBulkArray[m].loginId = studentHeaderBulkArray[m].loginId
            studentDetailsBulkArray[m].terminalId = terminalId
            studentDetailsBulkArray[m].studentId = studentHeaderBulkArray[m].studentId
        }


        let bulkCreationPromise = [];

        bulkCreationPromise[0] = model.lms_student_profile.bulkCreate(
            studentHeaderBulkArray, {
            transaction
        });

        bulkCreationPromise[1] = model.lms_student_subject_link.bulkCreate(
            studentDetailsBulkArray, {
            transaction
        });

        let bulkCreation = await Promise.all(bulkCreationPromise);

        await transaction.commit();
        return res.send({
            error: false,
            message: "student profile created successfully!",
            result: bulkCreation,
        });


    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}


exports.updateStudentProfile = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        let terminalId
        await getRemoteAddres(req).then(res => {
            terminalId = res
        })



        const validate = await student.validateAsync(req.body)

        let update = await model.lms_student_profile.update({
            ...validate,
            terminalId
        }, {
            where: {
                [Op.and]: [
                    { id: validate.id },
                    { organizationId: validate.organizationId },
                    { institutionId: validate.institutionId },
                    { groupId: validate.groupId }
                ]
            },
            transaction
        })

        for (let i = 0; i < validate.studentDetails.length; i++) {

            if (validate.studentDetails[i].id) {
                let update = await model.lms_student_subject_link.update({
                    ...validate.studentDetails[i],
                }, {
                    where: {
                        [Op.and]: [
                            { organizationId: validate.organizationId },
                            { groupId: validate.groupId },
                            { institutionId: validate.institutionId },
                            { id: validate.studentDetails[i].id }
                        ]
                    },
                    transaction
                })
            } else {
                let create = await model.lms_student_subject_link.create({
                    ...validate, ...validate.studentDetails[i],
                    loginId: validate.loginIdVal,
                    studentId: validate.studentId,
                    terminalId
                }, { transaction })
            }
        }

        await transaction.commit()
        return res.status(200).json({
            error: false,
            message: "Student profile updated!"
        })

    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}

exports.studentProfileDetails = async (req, res, next) => {
    try {

        const { organizationId, institutionId, groupId } = req.body

        let list = await model.lms_student_profile.findAll({
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId }
                ]
            }
        })


        return res.status(200).json({
            error: false,
            result: list
        })

    } catch (error) {
        next(error)
    }
}

exports.studentListbyId = async (req, res, next) => {
    try {

        const { organizationId, institutionId, groupId, studentId } = req.body

        let list = await model.lms_student_profile.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId },
                    { studentId }
                ]
            }
        })

        return res.status(200).json({
            error: false,
            result: list
        })

    } catch (error) {
        next(error)
    }
}



exports.userLogin = async (req, res, next) => {
    try {


        let terminalId
        await getRemoteAddres(req).then(res => {
            terminalId = res
        })

        let { userName, otp, password } = req.body;

        const email = userName;


        if (email) {
            const userDetail = await model.lms_user.findOne({
                where: {
                    email: email,
                },
                raw: true,
            });
            if (userDetail?.isActive == 0) {
                return res.status(401).json({ error:true,message: 'User Is Deactivated!' });
            }
            const userData = await model.lms_user.findOne({
                where: {
                    email: email,
                    isActive: 1,
                },
                include: [
                    {
                        model: model.lms_emp_master,
                        as: "emplDetails",
                        attributes: []
                    }
                ],
                attributes: {
                    include: [
                        [sequelize.col("emplDetails.employeeImage"), "employeeImage"]
                    ]
                },
                raw: true,

            });


            // console.log(userData.loginId)

            // let photo = await model.lms_emp_master.findOne({
            //     logging:console.log,
            //     where: {
            //         [Op.and]: [
            //             { employeeId: userData.loginId }
            //         ]
            //     },
            //     attributes:["employeeImage"]
            // })

            // console.log(photo)

            //  console.log(userData)

            if (!userData) {
                return res.status(401).json({error:true, message: 'Not a registered user!' });
            }
            let organizationId = userData.organizationId
            let institutionId = userData.institutionId
            let groupId = userData.groupId
            let userId = userData.userId
            let loginId = userData.loginId
            let roleId = userData.role
            let roleTypeId = userData.roleTypeId
            let userTypeId = userData.userType
            let userName = userData.userName
            let displayName = userData.displayName
            let image = userData.employeeImage
            let isSuperAdmin = userData.isSuperAdmin

            let updatedDate = userDetail?.updatedAt
            let endDate = moment()
            let startDate = moment(updatedDate, 'YYYY-MM-DD HH:mm:ss')
            let totalMinutes = endDate.diff(startDate, 'minutes')


            let userDetailsMultiple = await model.lms_user.count({
                where: {
                    [Op.and]: [
                        { email },
                        { isActive: 1 },
                        { isDeleted: 0 }
                    ]
                }
            })

            if (userDetailsMultiple > 1) {
                await transaction.rollback()
                return res.send(
                    {
                        error: true,
                        message: "Multiple users found, please contact admin.",
                    }
                )
            }


            if (otp) {
                if (otp != userDetail?.otp) {
                    return res.status(200).json({
                        error: true,
                        message: "Incorrect OTP"
                    })
                } else if (totalMinutes > 5) {
                    return res.status(200).json({
                        error: true,
                        message: "OTP has expired, We apologize for  inconvenience caused.we kindly request you to initiate a new OTP request."
                    })
                }
            } else if (password) {

                let isPasswordRight = false

                if (userDetail?.encryptedPassword) {

                    isPasswordRight = await bcrypt.compare(password, userDetail?.encryptedPassword)

                }

                if (!isPasswordRight) {

                    return res.status(200).json({ error: true, message: "Your userName or Password do not match." });
                }
                // else if (terminalId != userDetail.terminalId) {
                //     return res.send(
                //         {
                //             error: true,
                //             otherLogin: true,
                //             message: 'You seem to have logged in to other device!'
                //         }
                //     )
                // }

            }


            // if (userData?.encryptedPassword) {
            //     const cryptr = new Cryptr(secretKeyCryptr);

            //     // const salt = await bcryptjs.genSalt(10)
            //     // const password2 = await bcryptjs.hash(password1, salt);
            //     // isPasswordRight = await bcryptjs.compare(password, userData.encryptedPassword)
            //     isPasswordRight = (cryptr.decrypt(userData?.encryptedPassword) === password) ? true : false
            //     console.log(isPasswordRight)
            //     // console.log(password2)
            // }

            // if (!(userData?.encryptedPassword && isPasswordRight)) {
            //     return res.status(200).json({ error: true,message: 'Invalid credentials , userName or password incorrect' });
            // }

            const token = await authService.generateAuthToken(req, { loginId: userData.loginId })

            // Tracking user session

            res.status(200).json({
                error: false,
                message: 'Login successful',
                accessToken: token,
                result: { organizationId, institutionId, groupId, userId, loginId, roleId, roleTypeId, userTypeId, userName, displayName, image, isSuperAdmin }
            });
        }
        // else{


        //     if (!email || !password) {
        //         throw new Error("Please provide username and password!");
        //     }
        //     const userDetail = await model.lms_student_profile.findOne({
        //         where: {
        //             userName:email
        //         },
        //         raw: true,
        //     });
        //     if (userDetail.isActive == 0) {
        //         return res.status(401).json({ message: 'User Is Deactivated!' });
        //     }
        //     const userData = await model.lms_student_profile.findOne({
        //         where: {
        //             userName:email,
        //             isActive: 1,
        //         },
        //         raw: true,
        //     });

        //     if (!userData) {
        //         return res.status(401).json({ message: 'Not a registered user!' });
        //     }
        //     let organizationId = userData.organizationId
        //     let institutionId = userData.institutionId
        //     let groupId = userData.groupId
        //     let userId = userData.userId
        //     let loginId = userData.loginId
        //     let roleId = userData.role
        //     let roleTypeId = userData.roleTypeId
        //     let userTypeId = userData.userType
        //     let userName = userData.userName
        //    // const checkPassword = await bcryptjs.compare(password, userData?.encryptedPassword);

        //     if (password!=(userData.password)) {
        //         return res.status(402).json({ message: 'Invalid credentials!' });
        //     }

        //     const token = await authService.generateAuthToken(req, { loginId: userData.loginId })

        //     res.status(200).json({
        //         message: 'Login successful',
        //         accessToken: token,
        //         result: { organizationId, institutionId, groupId, userId, loginId, roleId, roleTypeId, userTypeId, userName }
        //     });

        // }
    } catch (error) {
        next(error)

    }
}


exports.inActiveCourseForStudentAndTutor = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {

        const { organizationId, groupId, institutionId, employeeId, studentId, userType, id, serialNumber, isActive, isDeleted } = req.body

        if (userType == "R0002") {
            let findIf = await model.lms_tutor_subject_link.findOne({
                where: {
                    [Op.and]: [
                        { organizationId },
                        { groupId },
                        { employeeId },
                        { institutionId },
                        { id },
                        { serialNumber }
                    ]
                },
                transaction
            })

            if (!findIf) {
                await transaction.rollback()
                return res.status(200).json({
                    error: true,
                    message: "No details found"
                })
            } else {

                let update = await model.lms_tutor_subject_link.update({
                    isActive, isDeleted
                }, {
                    where: {
                        [Op.and]: [
                            { organizationId },
                            { groupId },
                            { employeeId },
                            { institutionId },
                            { id },
                            { serialNumber }
                        ]
                    },
                    transaction
                })

                await transaction.commit()
                return res.status(200).json({
                    error: false,
                    message: "course unlinked"
                })
            }
        } else {

            let findIf = await model.lms_student_subject_link.findOne({
                where: {
                    [Op.and]: [
                        { organizationId },
                        { groupId },
                        { studentId },
                        { institutionId },
                        { id },
                        { serialNumber }
                    ]
                },
                transaction
            })

            if (!findIf) {
                await transaction.rollback()
                return res.status(200).json({
                    error: true,
                    message: "No details found"
                })
            } else {

                let update = await model.lms_student_subject_link.update({
                    isActive, isDeleted
                }, {
                    where: {
                        [Op.and]: [
                            { organizationId },
                            { groupId },
                            { studentId },
                            { institutionId },
                            { id },
                            { serialNumber }
                        ]
                    },
                    transaction
                })

                await transaction.commit()
                return res.status(200).json({
                    error: false,
                    message: "course unlinked"
                })
            }
        }

    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}

exports.createCourse = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        const validate = await courseDetails.validateAsync(req.body)
        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });

        const data = [];


        if (validate.userType === "R0002") {


            for (let i = 0; i < validate.children.length; i++) {

                let generateSerialNumber = await model.lms_tutor_subject_link.unscoped().findOne({
                    where: {
                        [Op.and]: [
                            { organizationId: validate.organizationId },
                            { groupId: validate.groupId },
                            { institutionId: validate.institutionId },
                            { employeeId: validate.employeeId }
                        ]
                    },
                    raw: true,
                    attributes: ["serialNumber"],
                    order: [
                        ["serialNumber", "DESC"]
                    ],
                    transaction
                })

                let serialNumber = generateSerialNumber?.serialNumber ? generateSerialNumber?.serialNumber + 1 : 1

                data[i] = await model.lms_tutor_subject_link.create({
                    ...validate, ...validate.children[i],
                    serialNumber,
                    terminalId: terminalId,

                },
                    {
                        transaction
                    })
            }
        } else {

            let findStudentId = await model.lms_emp_master.findOne({
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId },
                        { employeeId: validate.employeeId }
                    ]
                },
                transaction,
                attributes: ["stdRegnId"],
                raw: true
            })

            let studentId = findStudentId?.stdRegnId


            for (let i = 0; i < validate.studentDetails.length; i++) {


                // console.log(i)
                let generateSerialNumber = await model.lms_student_subject_link.unscoped().findOne({
                    where: {
                        [Op.and]: [
                            { organizationId: validate.organizationId },
                            { groupId: validate.groupId },
                            { institutionId: validate.institutionId },
                            { studentId }
                        ]
                    },
                    raw: true,
                    attributes: ["serialNumber"],
                    order: [
                        ["serialNumber", "DESC"]
                    ],
                    transaction
                })

              
                let serialNumber = generateSerialNumber?.serialNumber ? generateSerialNumber?.serialNumber + 1 : 1



                data[i] = await model.lms_student_subject_link.create({
                    ...validate, ...validate.studentDetails[i],
                    serialNumber,
                    terminalId: terminalId,
                },
                    {
                        transaction
                    })
            }

        }
        await transaction.commit();
        return res.send({
            error: false,
            message: "Course Linked Successfully",
            result: data
        })
    }
    catch (error) {
        await transaction.rollback();
        next(error)

    }
}

exports.updateCourse = async (req, res, next) => {
    const transaction = await sequelizeTransaction()
    try {
        const validate = await updateCourseDetails.validateAsync(req.body)
        let terminalId;
        await getRemoteAddres(req).then((res) => {
            terminalId = res
        });

        const data = [];

        if (validate.userType === "R0002") {
            for (let i = 0; i < validate.children.length; i++) {

                if (validate.children[i].id) {
                    data[i] = await model.lms_tutor_subject_link.update({
                        academicYear: validate.children[i].academicYear,
                        graduationType: validate.children[i].graduationType,
                        departmentCode: validate.children[i].departmentCode,
                        courseCode: validate.children[i].courseCode,
                        year: validate.children[i].year,
                        semester: validate.children[i].semester,
                        section: validate.children[i].section,
                        subjectCode: validate.children[i].subjectCode,
                        userId: validate.userId,
                        terminalId: terminalId,
                        formCode: validate.formCode
                    }, {
                        where: {
                            [Op.and]: [
                                { id: validate.children[i].id },
                                { organizationId: validate.organizationId },
                                { institutionId: validate.institutionId },
                                { groupId: validate.groupId }
                            ]

                        },
                        transaction

                    });
                } else {

                    let generateSerialNumber = await model.lms_tutor_subject_link.unscoped().findOne({
                        where: {
                            [Op.and]: [
                                { organizationId: validate.organizationId },
                                { groupId: validate.groupId },
                                { institutionId: validate.institutionId },
                                { employeeId: validate.employeeId }
                            ]
                        },
                        raw: true,
                        attributes: ["serialNumber"],
                        order: [
                            ["serialNumber", "DESC"]
                        ],
                        transaction
                    })
    
                    let serialNumber = generateSerialNumber?.serialNumber ? generateSerialNumber?.serialNumber + 1 : 1

                    data[i] = await model.lms_tutor_subject_link.create({
                        academicYear: validate.children[i].academicYear,
                        graduationType: validate.children[i].graduationType,
                        departmentCode: validate.children[i].departmentCode,
                        courseCode: validate.children[i].courseCode,
                        streamCode: validate.children[i].streamCode,
                        serialNumber:serialNumber,
                        year: validate.children[i].year,
                        semester: validate.children[i].semester,
                        section: validate.children[i].section,
                        subjectCode: validate.children[i].subjectCode,
                        organizationId: validate.organizationId,
                        institutionId: validate.institutionId,
                        employeeId: validate.employeeId,
                        groupId: validate.groupId,
                        userId: validate.userId,
                        terminalId: terminalId,
                        formCode: validate.formCode
                    }, { transaction });
                }
            }
        } else {

            let findStudentId = await model.lms_emp_master.findOne({
                where: {
                    [Op.and]: [
                        { organizationId: validate.organizationId },
                        { groupId: validate.groupId },
                        { institutionId: validate.institutionId },
                        { employeeId: validate.employeeId }
                    ]
                },
                transaction,
                attributes: ["stdRegnId"],
                raw: true
            })

            let studentId = findStudentId?.stdRegnId

            for (let i = 0; i < validate.studentDetails.length; i++) {

                if (validate.studentDetails[i].id) {
                    data[i] = await model.lms_student_subject_link.update({
                        ...validate.studentDetails[i],
                        terminalId: terminalId,
                        userId: validate.userId,
                        formCode: validate.formCode
                    }, {
                        where: {
                            [Op.and]: [
                                { id: validate.studentDetails[i].id },
                                { organizationId: validate.organizationId },
                                { institutionId: validate.institutionId },
                                { groupId: validate.groupId }
                            ]

                        },
                        transaction

                    });
                } else {

                    let generateSerialNumber = await model.lms_student_subject_link.unscoped().findOne({
                        where: {
                            [Op.and]: [
                                { organizationId: validate.organizationId },
                                { groupId: validate.groupId },
                                { institutionId: validate.institutionId },
                                { studentId }
                            ]
                        },
                        raw: true,
                        attributes: ["serialNumber"],
                        order: [
                            ["serialNumber", "DESC"]
                        ],
                        transaction
                    })
    
                  
                    let serialNumber = generateSerialNumber?.serialNumber ? generateSerialNumber?.serialNumber + 1 : 1

                    data[i] = await model.lms_student_subject_link.create({
                        ...validate,
                        ...validate.studentDetails[i],
                        serialNumber,
                        terminalId: terminalId,
                        userId: validate.userId,
                        formCode: validate.formCode
                    }, { transaction });

                }
            }

        }
        await transaction.rollback();
        return res.send({
            error: false,
            message: "Course Updated Successfully",

        })
    }
    catch (error) {
        // next(error)
        await transaction.rollback();
        next(error)
        //  await sendErrorMessageAndLogIt(['create', 'failed', 'employee education.'], error, __filename, res, req)
    }
}


exports.listOfCourse = async (req, res, next) => {
    try {

        const { organizationId, institutionId, groupId, } = req.body

        let list = await model.lms_tutor_subject_link.findOne({
            where: {
                [Op.and]: [
                    { organizationId },
                    { institutionId },
                    { groupId },
                ]
            }
        })

        return res.status(200).json({
            error: false,
            result: list
        })

    } catch (error) {
        next(error)
    }
}

exports.otpLogin = async (req, res, next) => {
    try {

        let { emailOrMobile } = req.body

        let isValidPhoneNumber = emailOrMobile ? validator.isMobilePhone(emailOrMobile, 'en-IN') : false;
        let isValidEmail = emailOrMobile ? validator.isEmail(emailOrMobile) : false;
        let isMobile = false;

        if (!isValidEmail && !isValidPhoneNumber) {
            return res.send(
                {
                    error: true,
                    message: 'Not a valid email or phone number.'
                }
            )
        }
        let findUser
        if (isValidEmail) {
            findUser = await model.lms_user.findOne({
                where: {
                    [Op.and]: [
                        { email: emailOrMobile },
                        { isActive: 1 }
                    ]
                },
                raw: true
            })
        }
        else {
            findUser = await model.lms_user.findOne({
                where: {
                    [Op.and]: [
                        { mobileNumber: emailOrMobile },
                        { isActive: 1 }
                    ]
                },
                raw: true
            })
        }
        if (!findUser) {
            return res.status(200).json({
                error: true,
                message: 'Not a registered user!'
            })
        }
        else {


            let userName = findUser.firstName

            let otp = Math.floor(100000 + Math.random() * 900000)

            let update = await model.lms_user.update({
                otp
            }, {
                where: {
                    [Op.and]: [
                        { email: emailOrMobile },
                        { isActive: 1 }
                    ]
                }
            })
            console.log(emailOrMobile)
            if (findUser) {
                sgMail.setApiKey(SEND_GRID_API);
                const msg = {
                    to: emailOrMobile,
                    from: 'arunk.dba@gmail.com',
                    subject: 'OTP Verification Request',
                    text: `
            Dear ${userName},
            
            In order to ensure the security of your account and protect your personal information, we require a one-time password (OTP) verification. This verification process helps us confirm your identity and prevent unauthorized access.
            
            OTP : ${otp}

            Please note that the OTP is time-sensitive and will expire after  5 minutes. Ensure that you enter the OTP promptly to avoid any inconvenience.
            
            If you did not initiate this OTP verification or suspect any unauthorized activity, please contact our support team immediately at 3005/5. We take the security of your account seriously and will investigate any potential concerns promptly.
            
            Best regards,
            
            Team LMS

            `

                }


                sgMail.send(msg).then((data) => {
                    // console.log(JSON.stringify(data))
                })
                    .catch((error) => {
                        // console.log('This is error', JSON.stringify(error))
                    })


                if (emailOrMobile || findUser?.mobileNumber) {

                    const smsData = {
                        mobiles: emailOrMobile || findUser.mobileNumber,
                        var: otp,
                    }

                    try {
                        emailOrMobile || findUser.mobileNumber ? await OTPsms(smsData) : false
                    }

                    catch (error) {

                    }
                }
            }

            return res.status(200).json({
                error: false,
                message: "OTP has been sent to email for verification",
                result: findUser
            })
        }

    } catch (error) {
        next(error)
    }
}


exports.resetPassword = async (req, res, next) => {
    try {

        const { password, uuidInput, oldPassword, email } = req.body

        //  const isUUIDValid = validate(uuidInput)


        const encryptedPassword = cryptr.encrypt(password);
        const salt = await bcryptjs.genSalt(10)
        const hashedPassword = await bcryptjs.hash(password, salt);

        // if (!isUUIDValid) {
        //     return res.send({
        //         error: true,
        //         message: "Not a valid link"
        //     })
        // }

        const userListValidation = await model.lms_user.findOne({
            where: {
                uuid: uuidInput
            },
            raw: true,
            attributes: ["isPasswordReset", "email", "password", "updatedAt"]

        })

        let updatedDate = userListValidation.updatedAt
        let endDate = moment()
        let startDate = moment(updatedDate, 'YYYY-MM-DD HH:mm:ss')
        let totalHours = endDate.diff(startDate, 'hours')

        if (totalHours >= 4) {

            return res.status(200).json({
                error: true,
                message: "Link is expired"
            })
        }


        if (!userListValidation) {
            return res.send(
                {
                    error: true,
                    status: 200,
                    message: 'Not a valid user action.'
                }
            )
        }

        if (userListValidation?.isPasswordReset === 1) {


            return res.send({
                error: true,
                message: "link is expired",
                result: userListValidation
            })
        }

        const updatePassword = await model.lms_user.update({
            password: encryptedPassword, encryptedPassword: hashedPassword, isPasswordReset: 1
        },
            {
                where: {
                    uuid: uuidInput
                }
            })


        return res.send({
            error: false,
            message: "password reset successfully...!",
            result: userListValidation
        })
    } catch (error) {
        next(error)
    }
}


exports.forgotPassword = async (req, res, next) => {
    let transaction = await sequelizeTransaction()
    try {

        const { email, password, otp } = req.body

        let findIf = await model.lms_user.findOne({
            where: {
                [Op.and]: [
                    { email },
                    { isActive: 1 }
                ]

            },
            transaction
        })

        let updatedDate = findIf?.updatedAt
        let endDate = moment()
        let startDate = moment(updatedDate, 'YYYY-MM-DD HH:mm:ss')
        let totalMinutes = endDate.diff(startDate, 'minutes')


        if (!otp) {
            return res.status(200).json({
                error: true,
                message: "Kindly provide OTP to proceed"
            })
        }


        if (otp != findIf?.otp) {
            return res.status(200).json({
                error: true,
                message: "Incorrect OTP"
            })
        } else if (totalMinutes > 5) {
            return res.status(200).json({
                error: true,
                message: "OTP has expired, We apologize for  inconvenience caused.we kindly request you to initiate a new OTP request."
            })
        }


        if (!findIf) {

            await transaction.rollback()
            return res.status(200).json({
                error: true,
                message: "Not a registered user!"
            })

        } else {


            const encryptedPassword = cryptr.encrypt(password);
            const salt = await bcryptjs.genSalt(10)
            const hashedPassword = await bcryptjs.hash(password, salt);

            let update = await model.lms_user.update({
                password: encryptedPassword, encryptedPassword: hashedPassword
            }, {
                where: {
                    [Op.and]: [
                        { email }
                    ]
                },
                transaction
            })

            await transaction.commit()
            return res.status(200).json({
                error: false,
                message: "Password updated successfully"
            })
        }



    } catch (error) {
        await transaction.rollback()
        next(error)
    }
}

exports.matchTheUserOtp = async (req, res, next) => {
    let transaction = await sequelizeTransaction()
    try {
        let { emailOrMobile, otp } = req.body
        let findIf = await model.lms_user.findOne({
            where: {
                [Op.and]: [
                    { email: emailOrMobile },
                    { isActive: 1 }
                ]
            },
            transaction
        })

        let updatedDate = findIf?.updatedAt
        let endDate = moment()
        let startDate = moment(updatedDate, 'YYYY-MM-DD HH:mm:ss')
        let totalMinutes = endDate.diff(startDate, 'minutes')

        if (otp != findIf?.otp) {
            return res.status(200).json({
                error: true,
                message: "Incorrect OTP"
            })
        } else if (totalMinutes > 5) {
            return res.status(200).json({
                error: true,
                message: "OTP has expired, We apologize for  inconvenience caused.we kindly request you to initiate a new OTP request."
            })
        }

        await transaction.commit();
        return res.status(200).json({
            error: false,
            message: "OTP validated successfully"
        })
    }
    catch (error) {
        await transaction.rollback()
        next(error)
    }
}

