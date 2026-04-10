'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class lms_application_codes extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  lms_application_codes.init({
    organizationId : {
      type : DataTypes.INTEGER,
      // allowNull : false,
    },
    groupId : {
            type : DataTypes.INTEGER,
            // allowNull : false,
        },
    institutionId : {
            type : DataTypes.INTEGER,
            // allowNull : false,
        },    
    codeId: DataTypes.STRING,
    codeType: DataTypes.STRING,
    codeTypeDesc: DataTypes.STRING,
    applicationCode: DataTypes.STRING,
    applicationCodeDesc: DataTypes.STRING,
    defaultStatus: DataTypes.INTEGER,
    sequence: DataTypes.INTEGER,
    terminalId: DataTypes.STRING,
    formCode: DataTypes.STRING,
    userId: DataTypes.STRING,
    isActive: DataTypes.INTEGER,
    isDeleted: DataTypes.INTEGER,

  }, {
    sequelize,
    modelName: 'lms_application_codes',
    // defaultScope: {
    //   where: {
    //     isActive: 1
    //   }
    // }
  });
  
  return lms_application_codes;
};





