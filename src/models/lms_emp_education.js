'use strict';
const {
    Model, DataTypes
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_emp_education extends Model {
        /**
       * helper method for defining associations.
       * this method is not a part of Sequelize lifecycle
       * this 'model/index' file will call this method automatically
       */
        static associations(models) {
            //define association here
        }
    };
    lms_emp_education.init({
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
        educationLevel: DataTypes.STRING,
        discipline: DataTypes.STRING,
        institution: DataTypes.STRING,
        university: DataTypes.STRING,
        percentage: DataTypes.STRING,
        grade: DataTypes.STRING,
        certificateId: DataTypes.STRING,
        yearOfPassing: DataTypes.INTEGER,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,
        uniqueIdentifier: DataTypes.STRING,
        status: DataTypes.INTEGER,
        userId: DataTypes.STRING,
        terminalId: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        formCode: DataTypes.STRING
    }, {
        sequelize,
        modelName: 'lms_emp_education',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });
    return lms_emp_education
}
