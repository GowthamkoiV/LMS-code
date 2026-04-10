'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_student_subject_link extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_student_subject_link.init({

        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        departmentCode: DataTypes.STRING,
        academicYear: DataTypes.STRING,
        graduationType: DataTypes.STRING,
        courseCode: DataTypes.STRING,
        streamCode: DataTypes.STRING,
        year: DataTypes.STRING,
        semester: DataTypes.STRING,
        section: DataTypes.STRING,
        subjectCode: DataTypes.STRING,
        studentId: DataTypes.STRING,
        serialNumber:DataTypes.INTEGER,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,

    }, {
        sequelize,
        modelName: 'lms_student_subject_link',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });

    lms_student_subject_link.associate = (model) => {
        lms_student_subject_link.belongsTo(model.lms_timetable_header, {
            foreignKey: 'section',
            as: "getSectionTimeTable",
            targetKey: 'section'
        })
    }

    return lms_student_subject_link;
};





