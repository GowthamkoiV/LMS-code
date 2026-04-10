'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_academic_master extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_academic_master.init({

        organizationId:DataTypes.INTEGER,
        groupId:DataTypes.INTEGER,
        institutionId:DataTypes.INTEGER,
        fromYear:DataTypes.INTEGER,
        toYear:DataTypes.INTEGER,
        fromMonth:DataTypes.INTEGER,
        toMonth:DataTypes.INTEGER,
        userId:DataTypes.STRING,
        terminalId:DataTypes.STRING,
        formCode:DataTypes.STRING,
        isActive:DataTypes.INTEGER,
        isDeleted:DataTypes.INTEGER,

    }, {
        sequelize,
        modelName: 'lms_academic_master',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });

    return lms_academic_master;
};





