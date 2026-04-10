'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_organisation_structure extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_organisation_structure.init({

        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        institutionCode: DataTypes.STRING,
        institutionHead: DataTypes.STRING,
        optionalDiscription: DataTypes.STRING,
        address: DataTypes.STRING,
        taluk: DataTypes.STRING,
        pinCode: DataTypes.INTEGER,
        state: DataTypes.STRING,
        country: DataTypes.STRING,
        postOffice: DataTypes.STRING,
        district: DataTypes.STRING,
        landline: DataTypes.INTEGER,
        mobile: DataTypes.INTEGER,
        email: DataTypes.STRING,
        webSite: DataTypes.STRING,
        reportingCurrency: DataTypes.STRING,
        timeZone: DataTypes.STRING,
        reportingTimeFormate: DataTypes.STRING,
        employeeCodePrefix: DataTypes.STRING,
        faxNumber: DataTypes.STRING,
        selectProof: DataTypes.STRING,
        logo_base64: DataTypes.STRING,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,

    }, {
        sequelize,
        modelName: 'lms_organisation_structure',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });

    return lms_organisation_structure;
};





