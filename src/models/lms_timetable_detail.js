'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_timetable_detail extends Model {

        static associate(models) {
        }
    };
    lms_timetable_detail.init({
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
        day: DataTypes.STRING,
        subjectCode: DataTypes.STRING,
        serialNumber: DataTypes.INTEGER,
        period: DataTypes.INTEGER,
        fromTime: DataTypes.STRING,
        toTime: DataTypes.STRING,
        tutorCode: DataTypes.STRING,
        updatedStatus:DataTypes.STRING,
        isExtraPeriod:DataTypes.INTEGER,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE,
    }, {
        sequelize,
        modelName: 'lms_timetable_detail',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });

    lms_timetable_detail.associate = (model)=>{
        lms_timetable_detail.belongsTo(model.lms_application_codes, {
            foreignKey: "subjectCode",
            as: "getSubjectDesc",
            targetKey: "applicationCode"
        })
        lms_timetable_detail.belongsTo(model.lms_emp_master, {
            foreignKey: "tutorCode",
            as: "getTutorDetails",
            targetKey: "employeeId"
        })
    }
    return lms_timetable_detail;
};