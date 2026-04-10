'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_fee_transaction_mode_details extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };

    lms_fee_transaction_mode_details.init({
        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        financialYear: DataTypes.INTEGER,
        studentCode: DataTypes.STRING,
        studentId: DataTypes.STRING,
        receiptId: DataTypes.INTEGER,
        receiptNumber: DataTypes.INTEGER,
        chequeNumber: DataTypes.INTEGER,
        serviceCharge: DataTypes.DECIMAL(18, 2),
        batchNumber: DataTypes.STRING,
        cardExpiry: DataTypes.STRING,
        cardHolderName: DataTypes.STRING,
        cardHolderphNumber: DataTypes.INTEGER,
        totalAmount: DataTypes.DECIMAL(18, 2),
        cardTerminalId: DataTypes.STRING,
        chequeDate: DataTypes.STRING,
        drawBank: DataTypes.STRING,
        chequeName: DataTypes.STRING,
        cardType: DataTypes.STRING,
        cardNumber: DataTypes.STRING,
        mobileWalletType: DataTypes.STRING,
        branchName: DataTypes.STRING,
        signatory1Code: DataTypes.STRING,
        signatory2Code: DataTypes.STRING,
        residantAt: DataTypes.STRING,
        stdGuardianName: DataTypes.STRING,
        policaStation: DataTypes.STRING,
        phoneNumber: DataTypes.INTEGER,
        referenceNumber: DataTypes.STRING,
        approvedAmount: DataTypes.DECIMAL(18, 2),
        paymentMode: DataTypes.STRING,
        userId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,


    }, {
        sequelize,
        modelName: 'lms_fee_transaction_mode_details',
    });


    return lms_fee_transaction_mode_details;
};