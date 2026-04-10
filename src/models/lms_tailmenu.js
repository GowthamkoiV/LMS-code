'use strict';
// const { DateCheck } = require('../utils/date_validation')
// const { DateCheckGet } = require('../utils/date_formate_converter')
const moment = require('moment')
const {
    Model, DataTypes
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_tailmenu extends Model {
        /**
         * helper method for defining associations. 
         * this method is not a part of sequelize lifecycle
         * the 'model/index' file will call this method automatically
         */
        static associations(models) {
            //define association here
        }
    };
    lms_tailmenu.init({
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
          },
          menuId: DataTypes.INTEGER,
          subMenuId: DataTypes.INTEGER,
          tailMenuName: DataTypes.STRING,
          tailMenuOrder: DataTypes.INTEGER,
          icon: DataTypes.STRING,
          link: DataTypes.STRING,
          isActive: DataTypes.INTEGER,
          terminalId : {
              type : DataTypes.STRING,
              allowNull : false,
          },
          formCode: DataTypes.STRING,
          pageName: DataTypes.STRING,
          title: DataTypes.STRING,
          userId: DataTypes.STRING,
      },
          {
              sequelize,
              modelName: 'lms_tailmenu',
              defaultScope : {
                  where : {
                    isActive : 1
                  }
                }
          });
    return lms_tailmenu;
};