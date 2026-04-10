'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_tutor_subject_link extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_tutor_subject_link.init({

        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        employeeId: DataTypes.STRING,
        serialNumber: DataTypes.INTEGER,
        academicYear: DataTypes.STRING,
        graduationType: DataTypes.STRING,
        departmentCode: DataTypes.STRING,
        courseCode: DataTypes.STRING,
        streamCode: DataTypes.STRING,
        year: DataTypes.STRING,
        semester: DataTypes.STRING,
        section: DataTypes.STRING,
        subjectCode: DataTypes.STRING,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,

    }, {
        sequelize,
        modelName: 'lms_tutor_subject_link',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });

    return lms_tutor_subject_link;
};





