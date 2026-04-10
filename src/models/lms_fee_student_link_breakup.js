'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_fee_student_link_breakup extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_fee_student_link_breakup.init({
        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        studentCode: DataTypes.STRING,
        studentId: DataTypes.STRING,
        linkId:DataTypes.INTEGER,
        packageCode: DataTypes.STRING,
        month: DataTypes.STRING,
        monthOrder: DataTypes.INTEGER,
        amount: DataTypes.DECIMAL(18, 2),
        paidAmount: DataTypes.DECIMAL(18, 2),
        balanceAmount: DataTypes.DECIMAL(18, 2),
        paymentStatus: DataTypes.STRING,
        refFinacialYear: DataTypes.INTEGER,
        refTransactionId: DataTypes.INTEGER,
        refTransactionNumber: DataTypes.INTEGER,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,

    }, {
        sequelize,
        modelName: 'lms_fee_student_link_breakup',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });

    lms_fee_student_link_breakup.associate = (model) => {
        lms_fee_student_link_breakup.belongsTo(model.lms_application_codes, {
            foreignKey: "month",
            as: "MonthDesc",
            targetKey: "applicationCode"
        })
        lms_fee_student_link_breakup.belongsTo(model.lms_fee_package_header, {
            foreignKey: "packageCode",
            as: "packageDetails",
            targetKey: "packageCode"
        })
    }


    return lms_fee_student_link_breakup;
};





