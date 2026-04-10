'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_fee_collection_header extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };

    lms_fee_collection_header.init({
        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        financialYear: DataTypes.INTEGER,
        transactionId: DataTypes.INTEGER,
        transactionNumber: DataTypes.INTEGER,
        academicYear: DataTypes.STRING,
        studentCode: DataTypes.STRING,
        studentId: DataTypes.STRING,
        packageCode: DataTypes.STRING,
        totalAmount: DataTypes.DECIMAL(18, 2),
        totalDiscount: DataTypes.DECIMAL(18, 2),
        netAmount: DataTypes.DECIMAL(18, 2),
        collectedAmount: DataTypes.DECIMAL(18, 2),
        paymentMode: DataTypes.STRING,
        userId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,


    }, {
        sequelize,
        modelName: 'lms_fee_collection_header',
    });
    lms_fee_collection_header.associate = function (models) {
        lms_fee_collection_header.belongsTo(models.lms_application_codes, {
              foreignKey: "paymentMode",
              as: "getPayment",
              targetKey: "applicationCode"
          })
        lms_fee_collection_header.belongsTo(models.lms_fee_package_header, {
              foreignKey: "packageCode",
              as: "getPackageName",
              targetKey: "packageCode"
          })
        lms_fee_collection_header.belongsTo(models.lms_emp_master, {
              foreignKey: "studentId",
              as: "getStudentName",
              targetKey: "stdRegnId"
          })
        }

    return lms_fee_collection_header;
};