'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_page_permission_details extends Model {
     
        static associate(models) {
        }
    };
    lms_page_permission_details.init({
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
        PermissionId: DataTypes.INTEGER,
        userType: DataTypes.STRING,
        roleTypeId: DataTypes.STRING,
        roleId: DataTypes.STRING,
        menuId: DataTypes.INTEGER,
        subMenuId: DataTypes.INTEGER,
        tailMenuId: DataTypes.INTEGER,
        pageId: DataTypes.INTEGER,
        add: DataTypes.INTEGER,
        edit: DataTypes.INTEGER,
        view: DataTypes.INTEGER,
        print: DataTypes.INTEGER,
        delete: DataTypes.INTEGER,
        authorized: DataTypes.INTEGER,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        isActive:DataTypes.STRING,
        formCode: DataTypes.STRING,
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE
    }, {
        sequelize,
        modelName: 'lms_page_permission_details',
        // defaultScope: {
        //     where: {
        //         isActive: 1
        //     }
        // }
    });
    lms_page_permission_details.associate = function (models) {
        lms_page_permission_details.belongsTo(models.lms_menu,
          {
            foreignKey: 'menuId',
            as: 'getMenuName',
            targetKey: 'id'
          }
        )
        lms_page_permission_details.belongsTo(
            models.lms_pages,
            {
              foreignKey : 'pageId',
              targetKey : 'id',
              as : 'getPages'
            }
          )
        lms_page_permission_details.belongsTo(  
            models.lms_page_permission,
            {
              foreignKey : 'menuId',
              targetKey : 'menu',
              as : 'getId'
            }
          )
      }
    return lms_page_permission_details;
};