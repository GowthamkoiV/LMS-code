'use strict';
const { Model, INTEGER } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_institution_table extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_institution_table.init({

        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionName: DataTypes.STRING,
        institutionCode: DataTypes.STRING,
        institutionShortName: DataTypes.STRING,
        institutionHead: DataTypes.STRING,
        optionalDiscription: DataTypes.STRING,
        address: DataTypes.STRING,
        taluk: DataTypes.STRING,
        pinCode: DataTypes.INTEGER,
        state: DataTypes.STRING,
        country: DataTypes.STRING,
        postOffice: DataTypes.STRING,
        district: DataTypes.STRING,
        landline: DataTypes.STRING,
        mobile: DataTypes.STRING,
        email: DataTypes.STRING,
        webSite: DataTypes.STRING,
        logo_base64: DataTypes.STRING,
        empPerfix: DataTypes.STRING,
        stdPerfix: DataTypes.STRING,
        syllabusFolderPath: DataTypes.STRING,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,

    }, {
        sequelize,
        modelName: 'lms_institution_table',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });
    lms_institution_table.associate = (models) => {
        lms_institution_table.belongsTo(
            models.lms_organisation_table,
            {
                foreignKey: "userId",
                as: "getOrganization",
                targetKey: "userId"
            }
        )
        lms_institution_table.belongsTo(
            models.lms_organisation_table,
            {
                foreignKey: "institutionShortName",
                as: "getBuissness",
                targetKey: "organisationShortName"
            }
        )
        lms_institution_table.belongsTo(
            models.lms_group_table,
            {
                foreignKey: "userId",
                as: "getGroupName",
                targetKey: "userId"
            }
        )
        lms_institution_table.belongsTo(
            models.lms_location_master,
            {
                foreignKey: "state",
                as: "getState",
                targetKey: "applicationCode"
            }
        )
        lms_institution_table.belongsTo(
            models.lms_location_master,
            {
                foreignKey: "district",
                as: "getDistrict",
                targetKey: "applicationCode"
            }
        )
        lms_institution_table.belongsTo(
            models.lms_location_master,
            {
                foreignKey: "taluk",
                as: "getThaluk",
                targetKey: "applicationCode"
            }
        )
        lms_institution_table.belongsTo(
            models.lms_location_master,
            {
                foreignKey: "country",
                as: "getCountry",
                targetKey: "applicationCode"
            }
        )
        lms_institution_table.belongsTo(
            models.lms_postoffice_details,
            {
                foreignKey: "postOffice",
                as: "postOfficeDetails",
                targetKey: "id"
            }
        )
    }
    return lms_institution_table;
};





