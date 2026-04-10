'use strict';
// const { DateCheck } = require('../utils/date_validation')
// const { DateCheckGet } = require('../utils/date_formate_converter')
const moment = require('moment')
const {
    Model, DataTypes
} = require('sequelize');
const { INTEGER } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_emp_personal_detail extends Model {
        /**
         * helper method for defining associations. 
         * this method is not a part of Sequelize lifecycle
         * the 'model/index' file will call this method automatically
         */
        static associations(models) {
            //define association here
        }
    };
    lms_emp_personal_detail.init({
    organizationId : {
      type : DataTypes.INTEGER,
      allowNull : false,
    },
    institutionId : {
            type : DataTypes.INTEGER,
            allowNull : false,
        },
        groupId : {
            type : DataTypes.INTEGER,
            allowNull : false,
        },
        employeeId: DataTypes.STRING,
        district:DataTypes.STRING,
        parmanentCountry:DataTypes.STRING,
        permanentdistrict:DataTypes.STRING,
        permanentPostOffice:DataTypes.INTEGER,
        parmanentPincode:DataTypes.INTEGER,
        parmanentstate:DataTypes.STRING,
        permanentTaluk:DataTypes.STRING,
        permanentAddress:DataTypes.STRING,
        emergencyContactPerson:DataTypes.STRING,
        emergencyContactNumber:DataTypes.STRING,
        relation:DataTypes.STRING,
        employeeCode: DataTypes.STRING,
        bloodGroup: DataTypes.STRING,
        dateOfBirth: DataTypes.DATE,
        religion: DataTypes.STRING,
        motherTongue: DataTypes.STRING,
        contactPerson: DataTypes.STRING,
        contactNumber: DataTypes.STRING,
        age: DataTypes.INTEGER,
        caste: DataTypes.STRING,
        formCode: DataTypes.STRING,
        pinCode:DataTypes.STRING,
        passportNumber: DataTypes.STRING,
        dateOfIssue: DataTypes.STRING,
          
        dateOfExpiry:DataTypes.STRING,
        placeIssued: DataTypes.STRING,
        address: DataTypes.STRING,
        city: DataTypes.STRING,
        state: DataTypes.STRING,
        country: DataTypes.STRING,
        resAddress: DataTypes.STRING,
        resCity: DataTypes.INTEGER,
        resState: DataTypes.STRING,
        resCountry: DataTypes.STRING,
        resDistrict: DataTypes.STRING,
        checkAddress:DataTypes.STRING,
        userId: DataTypes.STRING,
        postOffice: DataTypes.INTEGER,
        resPostOffice: DataTypes.INTEGER,
        resPinCode: DataTypes.INTEGER,
        terminalId : {
            type : DataTypes.STRING,
            allowNull : false,
        },


    }, {
        sequelize,
        modelName: 'lms_emp_personal_detail',
        defaultScope : {
            where : {
              isActive : 1
            }
          }
    });
    lms_emp_personal_detail.associate = (models) => {

      lms_emp_personal_detail.belongsTo(
          models.lms_postoffice_details,
          {
            foreignKey: 'postOffice',
            as: 'poDetails',
            targetKey: 'id'
          }
        )
        lms_emp_personal_detail.belongsTo(
          models.lms_postoffice_details,
          {
            foreignKey: 'resPostOffice',
            as: 'postDetails',
            targetKey: 'id'
          }
        )
        lms_emp_personal_detail.belongsTo(
            models.lms_location_master,
            {
              foreignKey: 'country',
              as: 'getCountryDetails',
              targetKey: 'applicationCode'
            }
          )
          lms_emp_personal_detail.belongsTo(
            models.lms_location_master,
            {
              foreignKey: 'state',
              as: 'getStateDetails',
              targetKey: 'applicationCode'
            }
          )
          lms_emp_personal_detail.belongsTo(
            models.lms_location_master,
            {
              foreignKey: 'permanentTaluk',
              as: 'getTalukDetail',
              targetKey: 'applicationCode'
            }
          )
       
          lms_emp_personal_detail.belongsTo(
            models.lms_location_master,
            {
              foreignKey: 'permanentDistrict',
              as: 'getDistDetails',
              targetKey: 'applicationCode'
            }
          )
    
      }
    return lms_emp_personal_detail;
}