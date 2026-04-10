'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_user extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_user.init({

        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        userName: DataTypes.STRING,
        email: DataTypes.STRING,
        isSuperAdmin: DataTypes.INTEGER,
        loginId: DataTypes.STRING,
        otp: DataTypes.INTEGER,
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
        role: DataTypes.STRING,
        roleTypeId: DataTypes.STRING,
        employeeId: DataTypes.STRING,
        userType: DataTypes.STRING,
        password: DataTypes.STRING,
        encryptedPassword: DataTypes.STRING,
        mobileNumber: DataTypes.STRING,
        uuid: DataTypes.STRING,
        isPasswordReset: DataTypes.INTEGER,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,

    }, {
        sequelize,
        modelName: 'lms_user',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });

    lms_user.associate=(model)=>{
        lms_user.belongsTo(model.lms_emp_master,{
            foreignKey:"loginId",
            as:"emplDetails",
            targetKey:"employeeId"
        })
    }

    return lms_user;
};





