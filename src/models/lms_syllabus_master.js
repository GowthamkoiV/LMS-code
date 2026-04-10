'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_syllabus_master extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_syllabus_master.init({

        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        academicYear: DataTypes.INTEGER,
        departmentCode: DataTypes.STRING,
        courseCode: DataTypes.STRING,
        streamCode: DataTypes.STRING,
        syllabusId: DataTypes.STRING,
        year: DataTypes.STRING,
        semester: DataTypes.STRING,
        section: DataTypes.STRING,
        subjectCode: DataTypes.STRING,
        chapter: DataTypes.STRING,
        folderId: DataTypes.STRING,
        encryptionKey: DataTypes.STRING,
        //  iv: DataTypes.STRING,
        userId: DataTypes.STRING,
        graduationType: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,
        chapterThumbnail: DataTypes.STRING,
        foldercodevalue: DataTypes.STRING,
    }, {
        sequelize,
        modelName: 'lms_syllabus_master',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });

    lms_syllabus_master.associate = function (models) {
        lms_syllabus_master.belongsTo(models.lms_application_codes, {
            foreignKey: "graduationType",
            as: "graduationTypevalue",
            targetKey: "applicationCode"
        })
        lms_syllabus_master.belongsTo(models.lms_department_master, {
            foreignKey: "departmentCode",
            as: "departmentvalue",
            targetKey: "departmentCode"
        })
        lms_syllabus_master.belongsTo(models.lms_application_codes, {
            foreignKey: "courseCode",
            as: "courseCodevalue",
            targetKey: "applicationCode"
        })
        lms_syllabus_master.belongsTo(models.lms_application_codes, {
            foreignKey: "year",
            as: "yearvalue",
            targetKey: "applicationCode"
        })
        lms_syllabus_master.belongsTo(models.lms_application_codes, {
            foreignKey: "semester",
            as: "semestervalue",
            targetKey: "applicationCode"
        })
        lms_syllabus_master.belongsTo(models.lms_application_codes, {
            foreignKey: "section",
            as: "sectionvalue",
            targetKey: "applicationCode"
        })
        lms_syllabus_master.belongsTo(models.lms_application_codes, {
            foreignKey: "subjectCode",
            as: "subjectCodevalue",
            targetKey: "applicationCode"
        })
        lms_syllabus_master.belongsTo(models.lms_application_codes, {
            foreignKey: "streamCode",
            as: "streamCodeVal",
            targetKey: "applicationCode"
        })
    }

    return lms_syllabus_master;
};





