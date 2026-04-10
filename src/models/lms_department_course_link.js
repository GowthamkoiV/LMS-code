'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_department_course_link extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_department_course_link.init({

        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        graduationType: DataTypes.STRING,
        graduation: DataTypes.STRING,
        academicYear: DataTypes.STRING,
        year: DataTypes.STRING,
        semester: DataTypes.STRING,
        section: DataTypes.STRING,
        subjectCode: DataTypes.STRING,
        fromDate: DataTypes.STRING,
        toDate: DataTypes.STRING,
        departmentCode: DataTypes.STRING,
        courseCode: DataTypes.STRING,
        streamCode:DataTypes.STRING,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,
        academicYear:DataTypes.STRING,

    }, {
        sequelize,
        modelName: 'lms_department_course_link',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });

    lms_department_course_link.associate = function (models) {
        lms_department_course_link.belongsTo(models.lms_application_codes, {
            foreignKey: "graduationType",
            as: "graduationTypevalue",
            targetKey: "applicationCode"
        })
        lms_department_course_link.belongsTo(models.lms_application_codes, {
            foreignKey: "graduation",
            as: "graduationvalue",
            targetKey: "applicationCode"
        })
        lms_department_course_link.belongsTo(models.lms_department_master, {
            foreignKey: "departmentCode",
            as: "departmentvalue",
            targetKey: "departmentCode"
        })
        lms_department_course_link.belongsTo(models.lms_application_codes, {
            foreignKey: "courseCode",
            as: "courseCodevalue",
            targetKey: "applicationCode"
        })
        lms_department_course_link.belongsTo(models.lms_application_codes, {
            foreignKey: "year",
            as: "yearvalue",
            targetKey: "applicationCode"
        })
        lms_department_course_link.belongsTo(models.lms_application_codes, {
            foreignKey: "semester",
            as: "semestervalue",
            targetKey: "applicationCode"
        })
        lms_department_course_link.belongsTo(models.lms_application_codes, {
            foreignKey: "section",
            as: "sectionvalue",
            targetKey: "applicationCode"
        })
        lms_department_course_link.belongsTo(models.lms_application_codes, {
            foreignKey: "streamCode",
            as: "streamCodevalue",
            targetKey: "applicationCode"
        })
        lms_department_course_link.belongsTo(models.lms_application_codes, {
            foreignKey: "subjectCode",
            as: "subjectCodevalue",
            targetKey: "applicationCode"
        })
    }

    return lms_department_course_link;
};





