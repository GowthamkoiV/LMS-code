'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_branch_statutory_details extends Model {
     
        static associate(models) {
        }
    };
    lms_branch_statutory_details.init({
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
        statutoryCode: DataTypes.STRING,
        statutoryDesc: DataTypes.STRING,
        documentNumber: DataTypes.INTEGER,
        documentType: DataTypes.STRING,
        documentSize: DataTypes.INTEGER,
        documentName: DataTypes.STRING,
        document: DataTypes.STRING,
        address: DataTypes.STRING,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE,
    }, {
        sequelize,
        modelName: 'lms_branch_statutory_details',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });
    lms_branch_statutory_details.associate = function (models) {
        lms_branch_statutory_details.belongsTo(models.lms_application_codes,
          {
            foreignKey: 'documentType',
            as: 'getDocument',
            targetKey: 'applicationCode'
          }
        )
        lms_branch_statutory_details.belongsTo(models.lms_application_codes,
          {
            foreignKey: 'statutoryCode',
            as: 'getStatutory',
            targetKey: 'applicationCode'
          }
        )
        lms_branch_statutory_details.belongsTo(models.lms_branch_table,
            {
              foreignKey: 'branchCode',
              as: 'getBranchDetails',
              targetKey: 'branchCode'
            }
          )
    }
    return lms_branch_statutory_details;
};