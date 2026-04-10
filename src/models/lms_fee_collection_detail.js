'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_fee_collection_detail extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };

    lms_fee_collection_detail.init({
        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        financialYear: DataTypes.INTEGER,
        transactionId: DataTypes.INTEGER,
        transactionNumber: DataTypes.INTEGER,
        serialNumber:DataTypes.INTEGER,
        studentCode: DataTypes.STRING,
        studentId: DataTypes.STRING,
        packageCode: DataTypes.STRING,
        month: DataTypes.STRING,
        feeType: DataTypes.STRING,
        feeGroup: DataTypes.STRING,
        feeClass: DataTypes.STRING,
        feeCode: DataTypes.STRING,
        rate: DataTypes.DECIMAL(18, 2),
        discountInPercentage: DataTypes.DECIMAL(18, 2),
        discountAmount: DataTypes.DECIMAL(18, 2),
        total: DataTypes.DECIMAL(18, 2),
        userId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,


    }, {
        sequelize,
        modelName: 'lms_fee_collection_detail',
    });


    return lms_fee_collection_detail;
};