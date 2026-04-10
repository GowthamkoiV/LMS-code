'use strict';
const model = require('../models/index');
//const { sequelize } = require('../../models/index');
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const zeros= require('../services/noOfZero')


module.exports=async function STUDENT_LOGINID_GENERATION({organizationId,groupId,institutionId}){
    let latestId = await model.lms_student_profile.findOne(
        {
            where:{
                [Op.and]:[
                    {organizationId},
                    {institutionId},
                    {groupId}
                ]
            },
           // limit : 1,
           attributes:["id"],
            order: [
                ['id', 'DESC']
            ],
            raw:true
                }
                )

   
        latestId = latestId?.id ? latestId?.id + 1  : 1
        
        const noOfZero = zeros(latestId, 4);

        

        const institutionIdValue = await model.lms_institution_table.findOne({
            where: {
                id: institutionId
            },
            raw: true,
            attributes: ["institutionShortName"]
        })

        
        const institutionShortName = institutionIdValue?.institutionShortName ?? "";

      
        const loginId = `${institutionShortName}${noOfZero}${latestId}`;
      //  const userName=`${institutionIdValue.tutorUserSuffix}`

        return {loginId,latestId,institutionShortName,noOfZero}
}