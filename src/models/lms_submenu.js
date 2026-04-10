'use strict';
// const { DateCheck } = require('../utils/date_validation')
// const { DateCheckGet } = require('../utils/date_formate_converter')
const moment = require('moment')
const {
    Model, DataTypes
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_submenu extends Model {
        /**
         * helper method for defining associations. 
         * this method is not a part of sequelize lifecycle
         * the 'model/index' file will call this method automatically
         */
        static associations(models) {
            //define association here
        }
    };
    lms_submenu.init({
        organizationId : {
              type : DataTypes.INTEGER,
              allowNull : false,
            },
                groupId : {
                    type : DataTypes.INTEGER,
                    allowNull : false,
                },
                institutionId : {
                    type : DataTypes.INTEGER,
                    allowNull : false,
                },    terminalId: DataTypes.STRING,
            menuId: DataTypes.INTEGER,
            userId : DataTypes.INTEGER,
            subMenuName: DataTypes.STRING,
            subMenuOrder: DataTypes.INTEGER,
            icon: DataTypes.STRING,
            link: DataTypes.STRING,
            isActive: DataTypes.INTEGER,
            pageName: DataTypes.STRING,
            title: DataTypes.STRING,
            formCode: DataTypes.STRING,
          },
            {
              sequelize,
              modelName: 'lms_submenu',
              defaultScope : {
                where : {
                  isActive : 1
                }
              }
            });

    return lms_submenu;
};