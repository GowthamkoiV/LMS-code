'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_postoffice_details extends Model {
     
        static associate(models) {
        }
    };
    lms_postoffice_details.init({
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
        postOffice: DataTypes.STRING,
        pincode: DataTypes.INTEGER,
        stdIsd: DataTypes.STRING,
        stateCodeId: DataTypes.STRING,
        talukCodeId: DataTypes.STRING,
        districtCodeId: DataTypes.STRING,
        countryCodeId: DataTypes.STRING,
        userId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE,
    }, {
        sequelize,
        modelName: 'lms_postoffice_details',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });
    lms_postoffice_details.associate = function (models) {
        lms_postoffice_details.belongsTo(models.lms_location_master,
          {
            foreignKey: 'stateCodeId',
            as: 'getState',
            targetKey: 'applicationCode'
          }
        )
        lms_postoffice_details.belongsTo(
          models.lms_location_master,
          {
            foreignKey: 'talukCodeId',
            as: 'getThaluk',
            targetKey: 'applicationCode'
          }
        )
        lms_postoffice_details.belongsTo(
          models.lms_location_master,
          {
            foreignKey: 'districtCodeId',
            as: 'getDistrict',
            targetKey: 'applicationCode'
          }
        )
        lms_postoffice_details.belongsTo(
          models.lms_location_master,
          {
            foreignKey: 'countryCodeId',
            as: 'getCountry',
            targetKey: 'applicationCode'
          }
        )
      }
    return lms_postoffice_details;
};