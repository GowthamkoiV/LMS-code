'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_fee_master extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };

    lms_fee_master.init({
        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        feeType: DataTypes.STRING,
        feeGroup: DataTypes.STRING,
        feeClass: DataTypes.STRING,
        feeCode: DataTypes.STRING,
        feeName: DataTypes.STRING,
        feeDisplayName: DataTypes.STRING,
        rate: DataTypes.DECIMAL(18, 2),
        rateEditable: DataTypes.INTEGER,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,



    }, {
        sequelize,
        modelName: 'lms_fee_master',
    });

    lms_fee_master.associate=(model)=>{
        lms_fee_master.belongsTo(model.lms_application_codes,{
            foreignKey:"feeType",
            as:"feeTypeValue",
            targetKey:"applicationCode"
        })
        lms_fee_master.belongsTo(model.lms_application_codes,{
            foreignKey:"feeGroup",
            as:"feeGroupValue",
            targetKey:"applicationCode"
        })
        lms_fee_master.belongsTo(model.lms_application_codes,{
            foreignKey:"feeClass",
            as:"feeClassValue",
            targetKey:"applicationCode"
        })
    }
    return lms_fee_master;
};