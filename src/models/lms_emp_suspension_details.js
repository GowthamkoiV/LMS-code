'use strict';
// const { DateCheck } = require('../utils/date_validation')
// const { DateCheckGet } = require('../utils/date_formate_converter')
const moment = require('moment')
const {
    Model, DataTypes
} = require('sequelize');
const { INTEGER } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_emp_suspension_details extends Model {
        /**
         * helper method for defining associations. 
         * this method is not a part of Sequelize lifecycle
         * the 'model/index' file will call this method automatically
         */
        static associations(models) {
            //define association here
        }
    };
    lms_emp_suspension_details.init({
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
        suspensionDate: DataTypes.STRING,
        noOfDays: DataTypes.INTEGER,
        revokeDate: DataTypes.STRING,
        suspensionReason: DataTypes.INTEGER,
        remarks: DataTypes.INTEGER,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER

    }, {
        sequelize,
        modelName: 'lms_emp_suspension_details',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });
    lms_emp_suspension_details.associate = (models) => {


    }
    return lms_emp_suspension_details;
}