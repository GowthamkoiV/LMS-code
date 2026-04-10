'use strict';
const { file } = require('pdfkit');
const model = require('../models/index');
//const { sequelize } = require('../../models/index');
const Sequelize = require('sequelize');
const Op = Sequelize.Op;


module.exports = async function FIND_SYLLABUS_CODE({ fileObj }) {



   
    let findCode = await model.lms_syllabus_master.findOne({
       
        where: {
            [Op.and]: [
                { organizationId: fileObj.organizationId },
                { groupId: fileObj.groupId },
                { institutionId: fileObj.groupId },
                // { departmentCode: fileObj.departmentCode },
                { courseCode: fileObj.courseCode },
                { year: fileObj.year },
                // { semester: fileObj.semester },
                // { section: fileObj.section },
                { subjectCode: fileObj.subjectCode },
                { chapter: fileObj.chapter }
            ]
        },
        raw: true,
       // attributes: ["folderId"]
    })

    // const iv = crypto.randomBytes(16);

    // let updateIv=await model.lms_syllabus_master.update({
    //     iv:iv
    // },{
    //     where:{
    //         [Op.and]: [
    //             { organizationId: fileObj.organizationId },
    //             { groupId: fileObj.groupId },
    //             { institutionId: fileObj.groupId },
    //             { departmentCode: fileObj.departmentCode },
    //             { courseCode: fileObj.courseCode },
    //             { year: fileObj.year },
    //             { semester: fileObj.semester },
    //             { section: fileObj.section },
    //             { subjectCode: fileObj.subjectCode },
    //             { chapter: fileObj.chapter }
    //         ]
    //     }
    // })

    // console.log(findCode)
    // console.log(findCode,"findCode")

    const folderId = findCode.folderId

    return folderId
}