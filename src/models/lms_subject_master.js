'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_subject_master extends Model {
     
        static associate(models) {
        }
    };
    lms_subject_master.init({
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
        subjectCode: DataTypes.STRING,
            subjectName: DataTypes.STRING,
            userId: DataTypes.STRING,
            terminalId: DataTypes.STRING,
            createdAt: DataTypes.DATE,
            updatedAt: DataTypes.DATE,
            formCode: DataTypes.STRING,
    }, {
        sequelize,
        modelName: 'lms_subject_master',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });
    return lms_subject_master;
};