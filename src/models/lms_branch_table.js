'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_branch_table extends Model {
     
        static associate(models) {
        }
    };
    lms_branch_table.init({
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
        branchCode: DataTypes.STRING,
        branchName: DataTypes.STRING,
        branchShortName: DataTypes.STRING,
        branchHead: DataTypes.STRING,
        address: DataTypes.STRING,
        taluk: DataTypes.STRING,
        state: DataTypes.STRING,
        country: DataTypes.STRING,
        postOffice: DataTypes.STRING,
        district: DataTypes.STRING,
        pinCode: DataTypes.INTEGER,
        landline: DataTypes.STRING,
        mobile: DataTypes.INTEGER,
        email: DataTypes.STRING,
        logo_base64: DataTypes.STRING,
        userId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE,
        terminalId: DataTypes.STRING,
    }, {
        sequelize,
        modelName: 'lms_branch_table',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });
    lms_branch_table.associate = function (models) {
        lms_branch_table.belongsTo(models.lms_location_master,
          {
            foreignKey: 'state',
            as: 'getState',
            targetKey: 'applicationCode'
          }
        )
        lms_branch_table.belongsTo(
          models.lms_location_master,
          {
            foreignKey: 'taluk',
            as: 'getThaluk',
            targetKey: 'applicationCode'
          }
        )
        lms_branch_table.belongsTo(
          models.lms_location_master,
          {
            foreignKey: 'district',
            as: 'getDistrict',
            targetKey: 'applicationCode'
          }
        )
        lms_branch_table.belongsTo(
          models.lms_location_master,
          {
            foreignKey: 'country',
            as: 'getCountry',
            targetKey: 'applicationCode'
          }
        )
      }
    return lms_branch_table;
};