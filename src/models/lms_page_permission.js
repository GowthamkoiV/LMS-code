'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class lms_page_permission extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  lms_page_permission.init({
organizationId : {
      type : DataTypes.INTEGER,
      allowNull : false,
    },
        groupId : {
            type : DataTypes.INTEGER,
            allowNull : false,
        },
    institutionId: DataTypes.INTEGER,    
    userType: DataTypes.STRING,
    roleTypeId: DataTypes.INTEGER,
    role: DataTypes.INTEGER,
    menu: DataTypes.INTEGER,
    subMenu: DataTypes.INTEGER,
    authorized:DataTypes.INTEGER,
    tailMenu: DataTypes.INTEGER,
    permissionId : DataTypes.INTEGER,
    formCode:DataTypes.STRING,
    terminalId: DataTypes.STRING,
    isActive: DataTypes.INTEGER,
    isDeleted: DataTypes.INTEGER,
    userId: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'lms_page_permission',
    defaultScope : {
      where : {
        isActive : 1
      }
    }
  });

  lms_page_permission.associate = (models) => {

    lms_page_permission.belongsTo(
      models.lms_menu,
      {
        foreignKey: 'menu',
        as: 'menuDetails',
        targetKey: 'id'
      }
    )

    lms_page_permission.hasMany(models.lms_page_permission_details,
      {
        sourceKey: 'permissionId',
        as: 'pageDetail',
        foreignKey: 'PermissionId'
      }
    )
  }
   


  return lms_page_permission;
};