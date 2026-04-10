'use strict';
// const { DateCheck } = require('../services/utilsServices/')
// const { DateCheckGet } = require('../utils/date_formate_converter')
const moment = require('moment')
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class  lms_emp_authorization extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associations(models) {
            // define association here
        }
    };
    lms_emp_authorization.init({
    organizationId : {
      type : DataTypes.INTEGER,
      allowNull : false,
    },
    institutionId : {
            type : DataTypes.INTEGER,
            allowNull : false,
        },
        groupId : {
            type : DataTypes.INTEGER,
            allowNull : false,
        },
        employeeCode: DataTypes.STRING,
        authorizationType:DataTypes.STRING,
        role:DataTypes.STRING,
        userNames:DataTypes.STRING,
        userId: DataTypes.STRING,
        terminalId : DataTypes.STRING,
        formName: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,
        authorizationLevel: DataTypes.INTEGER
      
    }, {
        sequelize,
        modelName: 'lms_emp_authorization',
        defaultScope : {
            where : {
              isActive : 1
            }
          }
    });
    lms_emp_authorization.associate = (models) => {
        lms_emp_authorization.belongsTo(models.lms_emp_master, {
            foreignKey: "userNames",
            as: "getName",
            targetKey: "employeeCode"
        })
   
    };
    
    return lms_emp_authorization;
};














