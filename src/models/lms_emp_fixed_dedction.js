'use strict';
const {
    Model, DataTypes
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_empfix_dedction extends Model {
        /**
         * helper method for defining associations.
         * this method is not a part of Sequelize lifecycle
         * this 'model/index' file will call this method automatically
         */
        static associations(models) {
            //define association here
        }
    };
    lms_empfix_dedction.init({
    organizationId : {
      type : DataTypes.INTEGER,
      allowNull : false,
    },
        institutionId : {
            type : DataTypes.INTEGER,
            allowNull : false,
        },
        groupId : {
            type : DataTypes.INTEGER,
            allowNull : false,
        },
        employeeId: DataTypes.INTEGER,
        erCode: DataTypes.INTEGER,
        erDescription: DataTypes.STRING,
        employeeCode: DataTypes.STRING,
        amount: DataTypes.DECIMAL(18, 3),
        termsApplicable: DataTypes.STRING,
        terms: DataTypes.STRING,
        lastInstallment: DataTypes.DECIMAL(18, 3),
        reference: DataTypes.STRING,
        completedTerms: DataTypes.STRING,
        paidAmount: DataTypes.DECIMAL(18, 3),
        balance: DataTypes.DECIMAL(18, 3),
        skipPayroll: DataTypes.STRING,
        remarks: DataTypes.STRING,
        status: DataTypes.INTEGER,
        userId: DataTypes.STRING,
        terminalId : {
            type : DataTypes.STRING,
            allowNull : false,
        },
        formName: DataTypes.STRING
    }, {
        sequelize,
        modelName: 'lms_empfix_dedction',
        defaultScope : {
            where : {
              isActive : 1
            }
          }
    });
    return lms_empfix_dedction;
}