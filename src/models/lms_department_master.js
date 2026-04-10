'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_department_master extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_department_master.init({


        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        departmentType: DataTypes.STRING,
        departmentCode: DataTypes.STRING,
        departmentShortName: DataTypes.STRING,
        departmentName: DataTypes.STRING,
        departmentStatus:DataTypes.STRING,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,

    }, {
        sequelize,
        modelName: 'lms_department_master',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });

    lms_department_master.associate=function(models){
        lms_department_master.belongsTo(models.lms_application_codes,{
            foreignKey:"departmentType",
            as:"departmentTypeValue",
            targetKey:"applicationCode"
        })
        lms_department_master.belongsTo(models.lms_application_codes,{
            foreignKey:"departmentStatus",
            as:"departmentStatusValue",
            targetKey:"applicationCode"
        })
    }

    return lms_department_master;
};





