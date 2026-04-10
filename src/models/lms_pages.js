'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_pages extends Model {
     
        static associate(models) {
        }
    };
    lms_pages.init({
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
        menuId: DataTypes.INTEGER,
        subMenuId: DataTypes.INTEGER,
        tailMenuId: DataTypes.INTEGER,
        pageName: DataTypes.STRING,
        title: DataTypes.STRING,
        pageLink: DataTypes.STRING,
        pageOrder: DataTypes.INTEGER,
        icon: DataTypes.STRING,
        add: DataTypes.INTEGER,
        edit: DataTypes.INTEGER,
        view: DataTypes.INTEGER,
        delete: DataTypes.INTEGER,
        print: DataTypes.INTEGER,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING
    }, {
        sequelize,
        modelName: 'lms_pages',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });
    lms_pages.associate = function (models) {
        lms_pages.belongsTo(models.lms_submenu,
          {
            foreignKey: 'subMenuId',
            as: 'getSubMenuName',
            targetKey: 'id'
          }
        )
        lms_pages.belongsTo(
          models.lms_tailmenu,
          {
            foreignKey: 'tailMenuId',
            as: 'getTailMenuName',
            targetKey: 'id'
          }
        )
        lms_pages.belongsTo(
            models.lms_menu,
            {
              foreignKey: 'menuId',
              as: 'getMenuName',
              targetKey: 'id'
            }
          )
      }
    return lms_pages;
};