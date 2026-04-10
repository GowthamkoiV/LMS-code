'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_fee_collection_recepit extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };

    lms_fee_collection_recepit.init({
        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        financialYear: DataTypes.INTEGER,
        studentCode: DataTypes.STRING,
        studentId: DataTypes.STRING,
        receiptId: DataTypes.INTEGER,
        receiptNumber: DataTypes.INTEGER,
        totalAmount: DataTypes.DECIMAL(18, 2),
        totalDiscount: DataTypes.DECIMAL(18, 2),
        netAmount: DataTypes.DECIMAL(18, 2),
        collectedAmount: DataTypes.DECIMAL(18, 2),
        refFinacialYear: DataTypes.INTEGER,
        refTransactionId: DataTypes.INTEGER,
        refTransactionNumber: DataTypes.INTEGER,
        paymentMode: DataTypes.STRING,
        userId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,


    }, {
        sequelize,
        modelName: 'lms_fee_collection_recepit',
    });


    return lms_fee_collection_recepit;
};