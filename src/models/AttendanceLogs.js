'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class AttendanceLogs extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  AttendanceLogs.init({
    organizationId: DataTypes.INTEGER,
    groupId: DataTypes.INTEGER,
    businessId: DataTypes.INTEGER,
    AttendanceLogId: DataTypes.INTEGER,
    AttendanceDate: DataTypes.DATE,
    EmployeeId: DataTypes.INTEGER,
    InTime: DataTypes.TIME,
    InDeviceId: DataTypes.STRING,
    OutTime: DataTypes.TIME,
    OutDeviceId: DataTypes.STRING,
    Duration: DataTypes.DECIMAL,
    LateBy: DataTypes.STRING,
    EarlyBy: DataTypes.STRING,
    IsOnLeave: DataTypes.STRING,
    LeaveType: DataTypes.STRING,
    LeaveDuration: DataTypes.DECIMAL,
    WeeklyOff: DataTypes.STRING,
    Holiday: DataTypes.STRING,
    LeaveRemarks: DataTypes.STRING,
    PunchRecords: DataTypes.STRING,
    ShiftId: DataTypes.STRING,
    Present: DataTypes.STRING,
    Absent: DataTypes.STRING,
    StatusCode: DataTypes.STRING,
    P1Status: DataTypes.STRING,
    P2Status: DataTypes.STRING,
    P3Status: DataTypes.STRING,
    IsonSpecialOff: DataTypes.STRING,
    SpecialOffType: DataTypes.STRING,
    SpecialOffRemark: DataTypes.STRING,
    SpecialOffDuration: DataTypes.STRING,
    OverTime: DataTypes.STRING,
    OverTimeE: DataTypes.STRING,
    MissedOutPunch: DataTypes.STRING,
    Remarks: DataTypes.STRING,
    MissedInPunch: DataTypes.STRING,
    C1: DataTypes.STRING,
    C2: DataTypes.STRING,
    C3: DataTypes.STRING,
    C5: DataTypes.STRING,
    C6: DataTypes.STRING,
    C7: DataTypes.STRING,
    C4: DataTypes.STRING,
    LeaveTypeId: DataTypes.STRING,
    LossOfHours: DataTypes.STRING,
    isActive: DataTypes.STRING,
    isDeleted: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'AttendanceLogs',
    defaultScope: {
      where: {
        isActive: 1
      }
    }
  });

  AttendanceLogs.associate = function (model) {
    AttendanceLogs.belongsTo(model.lms_emp_master, {
      foreignKey: "EmployeeId",
      as: "getDetails",
      targetKey: "biometricCode"
    })
  }

  return AttendanceLogs;
};

