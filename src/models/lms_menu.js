'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_menu extends Model {
     
        static associate(models) {
        }
    };
    lms_menu.init({
        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        menuName: DataTypes.STRING,
        menuOrder: DataTypes.INTEGER,
        icon: DataTypes.STRING,
        link: DataTypes.STRING,
        isHomeMenu: DataTypes.INTEGER,
        isSubMenu: DataTypes.INTEGER,
        isTailMenu: DataTypes.INTEGER,
        pageName: DataTypes.STRING,
        title: DataTypes.STRING,
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE,
        userId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        terminalId: DataTypes.STRING,
    }, {
        sequelize,
        modelName: 'lms_menu',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });
    lms_menu.associate = function (models) {
        lms_menu.belongsTo(models.lms_submenu,
          {
            foreignKey: 'id',
            as: 'getSubMenuName',
            targetKey: 'menuId'
          }
        )
        lms_menu.belongsTo(
          models.lms_tailmenu,
          {
            foreignKey: 'id',
            as: 'getTailMenuName',
            targetKey: 'menuId'
          }
        )
      }
    return lms_menu;
};