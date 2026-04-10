'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_acc_bookcodes extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_acc_bookcodes.init({

        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        financialYear: DataTypes.INTEGER,
        bookType: DataTypes.STRING,
        bookCode: DataTypes.STRING,
        voucherType: DataTypes.STRING,
        voucherCode: DataTypes.STRING,
        transactionId: DataTypes.INTEGER,
        startVoucherNumber: DataTypes.INTEGER,
        currentVoucherNumber: DataTypes.INTEGER,
        currentVoucherDate: DataTypes.STRING,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,

    }, {
        sequelize,
        modelName: 'lms_acc_bookcodes',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });

    return lms_acc_bookcodes;
};





