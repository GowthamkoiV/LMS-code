'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_fee_package_header extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };

    lms_fee_package_header.init({
        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        academicYear: DataTypes.STRING,
        graduationType: DataTypes.STRING,
        graduation: DataTypes.STRING,
        departmentCode: DataTypes.STRING,
        courseCode: DataTypes.STRING,
        streamCode:DataTypes.STRING,
        year: DataTypes.STRING,
        semester: DataTypes.STRING,
        packageCode: DataTypes.STRING,
        packageName: DataTypes.STRING,
        totalAmount: DataTypes.DECIMAL(18, 2),
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,



    }, {
        sequelize,
        modelName: 'lms_fee_package_header',
    });

    lms_fee_package_header.associate=(model)=>{
        lms_fee_package_header.belongsTo(model.lms_application_codes,{
            foreignKey:"graduationType",
            as:"graduationTypeValue",
            targetKey:"applicationCode"
        })
        lms_fee_package_header.belongsTo(model.lms_application_codes,{
            foreignKey:"graduation",
            as:"graduationValue",
            targetKey:"applicationCode"
        })
        lms_fee_package_header.belongsTo(model.lms_application_codes,{
            foreignKey:"courseCode",
            as:"courseCodeValue",
            targetKey:"applicationCode"
        })
        lms_fee_package_header.belongsTo(model.lms_application_codes,{
            foreignKey:"year",
            as:"yearValue",
            targetKey:"applicationCode"
        })
        lms_fee_package_header.belongsTo(model.lms_application_codes,{
            foreignKey:"semester",
            as:"semesterValue",
            targetKey:"applicationCode"
        })
        lms_fee_package_header.belongsTo(model.lms_department_master,{
            foreignKey:"departmentCode",
            as:"departmentCodeValue",
            targetKey:"departmentCode"
        })
        lms_fee_package_header.belongsTo(model.lms_application_codes,{
            foreignKey:"streamCode",
            as:"streamCodeValue",
            targetKey:"applicationCode"
        })
    }


    return lms_fee_package_header;
};