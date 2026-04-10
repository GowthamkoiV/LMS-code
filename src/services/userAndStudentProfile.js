'use strict';
const model = require("../models/index");
const STUDENT_LOGINID_GENERATION=require('../services/student_loginId_generation')
const Cryptr = require('cryptr');


const studentProfile=async(validateStudent,transaction)=>{


    let studentHeader=[]
    let studentDetails=[]

   

    for(let i=0;i<validateStudent.bulkStudentDetails.length;i++){

    
        let organizationId=validateStudent.organizationId
        let institutionId=validateStudent.institutionId
        let groupId=validateStudent.groupId

        const cryptr = new Cryptr(validateStudent.bulkStudentDetails[i].password);

        const encryptedPassword = cryptr.encrypt(validateStudent.bulkStudentDetails[i].password);

        let userName=`${validateStudent.bulkStudentDetails[i].studentId}@student.com`

        const loginId=await STUDENT_LOGINID_GENERATION({organizationId,institutionId,groupId})
        studentHeader.push({
            organizationId:validateStudent.organizationId,
            groupId:validateStudent.groupId,
            institutionId:validateStudent.institutionId,
            loginId:loginId,
            userName:userName,

            studentId:validateStudent.bulkStudentDetails[i].studentId,
            email:validateStudent.bulkStudentDetails[i].email,
            firstName:validateStudent.bulkStudentDetails[i].firstName,
            SecondName:validateStudent.bulkStudentDetails[i].SecondName,
            displayName:validateStudent.bulkStudentDetails[i].displayName,
            dateOfBirth:validateStudent.bulkStudentDetails[i].dateOfBirth,
            gender:validateStudent.bulkStudentDetails[i].gender,
            addressline1:validateStudent.bulkStudentDetails[i].addressline1,
            country:validateStudent.bulkStudentDetails[i].country,
            state:validateStudent.bulkStudentDetails[i].state,
            city:validateStudent.bulkStudentDetails[i].city,
            pincode:validateStudent.bulkStudentDetails[i].pincode,
            password:validateStudent.bulkStudentDetails[i].password,
            mobileNumber:validateStudent.bulkStudentDetails[i].mobileNumber,

            encryptedPassword:encryptedPassword,
            userType:validateStudent.userType,
            userId:validateStudent.userId,
            formCode:validateStudent.formCode

        })

        for(let j=0;j<validateStudent.studentDetails.length;j++){

            studentDetails.push({

                ...validateStudent,
                loginId:loginId,
                studentId:validateStudent.bulkStudentDetails[i].studentId,
                ...validateStudent.studentDetails[j]
            })

        }
        await model.lms_student_profile.bulkCreate(studentHeader, { transaction });
        await model.lms_student_subject_link.bulkCreate(studentDetails, { transaction });

    }

}

module.exports = {
    
    studentProfile
};