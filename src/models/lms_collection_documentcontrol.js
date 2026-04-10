'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_collection_documentcontrol extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_collection_documentcontrol.init({

        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        financialYear: DataTypes.INTEGER,
        transactionCode: DataTypes.STRING,
        transactionCategory: DataTypes.STRING,
        transactionSeries: DataTypes.STRING,
        transcationMode: DataTypes.STRING,
        transactionId: DataTypes.INTEGER,
        startTransactionNumber: DataTypes.INTEGER,
        currentTransactionNumber: DataTypes.INTEGER,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,

    }, {
        sequelize,
        modelName: 'lms_collection_documentcontrol',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });

    return lms_collection_documentcontrol;
};





