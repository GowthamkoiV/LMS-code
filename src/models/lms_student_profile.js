'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_student_profile extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_student_profile.init({

        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        userName: DataTypes.STRING,
        email: DataTypes.STRING,
        studentId:DataTypes.STRING,
        loginId: DataTypes.STRING,
        firstName: DataTypes.STRING,
        SecondName: DataTypes.STRING,
        displayName: DataTypes.STRING,
        dateOfBirth: DataTypes.STRING,
        gender: DataTypes.STRING,
        addressline1: DataTypes.STRING,
        country: DataTypes.STRING,
        state: DataTypes.STRING,
        city: DataTypes.STRING,
        pincode: DataTypes.INTEGER,
        userType: DataTypes.STRING,
        password: DataTypes.STRING,
        encryptedPassword: DataTypes.STRING,
        mobileNumber: DataTypes.INTEGER,
        uuid: DataTypes.STRING,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,

    }, {
        sequelize,
        modelName: 'lms_student_profile',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });

    return lms_student_profile;
};





