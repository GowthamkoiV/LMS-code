'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_fee_package_detail extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };

    lms_fee_package_detail.init({
        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        packageCode: DataTypes.STRING,
        serialNumber: DataTypes.INTEGER,
        feeType: DataTypes.STRING,
        feeGroup: DataTypes.STRING,
        feeClass: DataTypes.STRING,
        feeCode: DataTypes.STRING,
        rate: DataTypes.DECIMAL(18, 2),
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,



    }, {
        sequelize,
        modelName: 'lms_fee_package_detail',
    });

    lms_fee_package_detail.associate = (model) => {
        lms_fee_package_detail.belongsTo(model.lms_application_codes, {
            foreignKey: "feeType",
            as: "feeTypeValue",
            targetKey: "applicationCode"
        })
        lms_fee_package_detail.belongsTo(model.lms_application_codes, {
            foreignKey: "feeGroup",
            as: "feeGroupValue",
            targetKey: "applicationCode"
        })
        lms_fee_package_detail.belongsTo(model.lms_application_codes, {
            foreignKey: "feeClass",
            as: "feeClassValue",
            targetKey: "applicationCode"
        })
        lms_fee_package_detail.belongsTo(model.lms_fee_master, {
            foreignKey: "feeCode",
            as: "feeCodeValue",
            targetKey: "feeCode"
        })
    }
    return lms_fee_package_detail;
};