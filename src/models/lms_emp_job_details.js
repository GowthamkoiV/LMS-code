'use strict';
// const { DateCheck } = require('../utils/date_validation')
// const { DateCheckGet } = require('../utils/date_formate_converter')
const moment = require('moment')
const {
    Model, DataTypes
} = require('sequelize');
// const hrmemployeemarkettngallowance = require('./hrmemployeemarkettngallowance');
module.exports = (sequelize, DataTypes) => {
    class lms_emp_job_details extends Model {
        /**
         * helper method for definig associations
         * this method is not a part of Sequelize lifecycle
         * the 'model/index' file will call this method automatically
         */
        static associations(models) {
            //define association here
        }
    };
    lms_emp_job_details.init({
        organizationId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        institutionId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        groupId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        employeeId: DataTypes.STRING,
        serialNo: DataTypes.INTEGER,
        fromDate: DataTypes.DATE,
        toDate: DataTypes.DATE,
        departmentCode: DataTypes.STRING,
        designationCode: DataTypes.STRING,
        companyName: DataTypes.STRING,
        status: DataTypes.INTEGER,
        experienceMonths: DataTypes.INTEGER,
        userId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,
    }, {
        sequelize,
        modelName: 'lms_emp_job_details',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });
    return lms_emp_job_details
}