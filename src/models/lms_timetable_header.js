'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class lms_timetable_header extends Model {

    static associate(models) {
    }
  };
  lms_timetable_header.init({
    organizationId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    groupId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    institutionId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    timetableCode: DataTypes.STRING,
    academicYear: DataTypes.STRING,
    graduationType: DataTypes.STRING,
    departmentCode: DataTypes.STRING,
    courseCode: DataTypes.STRING,
    streamCode:DataTypes.STRING,
    year: DataTypes.STRING,
    semester: DataTypes.STRING,
    section: DataTypes.STRING,
    fromDate: DataTypes.STRING,
    toDate: DataTypes.STRING,
    duration: DataTypes.STRING,
    numberofPeriods: DataTypes.INTEGER,
    startTime: DataTypes.STRING,
    numberofBreaks: DataTypes.INTEGER,
    userId: DataTypes.STRING,
    terminalId: DataTypes.STRING,
    formCode: DataTypes.STRING,
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  }, {
    sequelize,
    modelName: 'lms_timetable_header',
    defaultScope: {
      where: {
        isActive: 1
      }
    }
  });
  lms_timetable_header.associate = function (models) {
    lms_timetable_header.belongsTo(models.lms_department_master,
      {
        foreignKey: 'departmentCode',
        as: 'getDepartment',
        targetKey: 'departmentCode'
      }
    )
    lms_timetable_header.belongsTo(
      models.lms_application_codes,
      {
        foreignKey: 'courseCode',
        as: 'getCorse',
        targetKey: 'applicationCode'
      }
    )
    lms_timetable_header.belongsTo(
      models.lms_application_codes,
      {
        foreignKey: 'year',
        as: 'getYear',
        targetKey: 'applicationCode'
      }
    )
    lms_timetable_header.belongsTo(
      models.lms_application_codes,
      {
        foreignKey: 'semester',
        as: 'getSemester',
        targetKey: 'applicationCode'
      }
    )
    lms_timetable_header.belongsTo(
      models.lms_application_codes,
      {
        foreignKey: 'section',
        as: 'getSection',
        targetKey: 'applicationCode'
      }
    )
    lms_timetable_header.belongsTo(
      models.lms_application_codes,
      {
        foreignKey: 'streamCode',
        as: 'getStream',
        targetKey: 'applicationCode'
      }
    )
    lms_timetable_header.belongsTo(
      models.lms_application_codes,
      {
        foreignKey: 'graduationType',
        as: 'getGraduation',
        targetKey: 'applicationCode'
      }
    )
  }
  return lms_timetable_header;
};