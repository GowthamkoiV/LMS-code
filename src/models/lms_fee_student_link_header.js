'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_fee_student_link_header extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_fee_student_link_header.init({
        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        studentCode: DataTypes.STRING,
        studentId: DataTypes.STRING,
        linkId: DataTypes.INTEGER,
        acdemicYear: DataTypes.STRING,
        packageCode: DataTypes.STRING,
        feeCollectionPeriod: DataTypes.STRING,
        collectedAmount: DataTypes.DECIMAL(18, 2),
        totalAmount: DataTypes.DECIMAL(18, 2),
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,

    }, {
        sequelize,
        modelName: 'lms_fee_student_link_header',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });

    lms_fee_student_link_header.associate = (model) => {
        lms_fee_student_link_header.belongsTo(model.lms_application_codes, {
            foreignKey: "feeCollectionPeriod",
            as: "periodDesc",
            targetKey: "applicationCode"
        })
        lms_fee_student_link_header.belongsTo(model.lms_emp_master, {
            foreignKey: "studentId",
            as: "studentDetails",
            targetKey: "stdRegnId"
        })
        lms_fee_student_link_header.belongsTo(model.lms_fee_package_header, {
            foreignKey: "packageCode",
            as: "getpackageName",
            targetKey: "packageCode"
        })
        // lms_fee_student_link_header.belongsTo(model.lms_fee_package_header,{
        //     foreignKey:"packageCode",
        //     as:"getAcademicYear",
        //     targetKey:"packageCode"
        // })
    }

    return lms_fee_student_link_header;
};





