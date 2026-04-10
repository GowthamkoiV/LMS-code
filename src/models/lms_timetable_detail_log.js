'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_timetable_detail_log extends Model {

        static associate(models) {
        }
    };
    lms_timetable_detail_log.init({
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
        logId:DataTypes.INTEGER,
        day: DataTypes.STRING,
        subjectCode: DataTypes.STRING,
        serialNumber: DataTypes.INTEGER,
        period: DataTypes.INTEGER,
        fromTime: DataTypes.STRING,
        toTime: DataTypes.STRING,
        tutorCode: DataTypes.STRING,
        updatedStatus:DataTypes.STRING,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE,
    }, {
        sequelize,
        modelName: 'lms_timetable_detail_log',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });
    return lms_timetable_detail_log;
};