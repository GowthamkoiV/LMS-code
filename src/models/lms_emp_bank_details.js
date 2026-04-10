'use strict';
// const { DateCheck } = require('../utils/date_validation')
// const { DateCheckGet } = require('../utils/date_formate_converter')
const moment = require('moment')
const {
    Model, DataTypes
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_emp_bank_details extends Model {
        /**
         * helper method for defining associations.
         * this method is not a part of Sequelize lifecycle
         * this 'model/index' file will call this method automatically
         */
        static associations(models) {
            //define association here
        }
    };
    lms_emp_bank_details.init({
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
        employeeId: DataTypes.STRING,
        employeeCode: DataTypes.STRING,
        bankCode: DataTypes.STRING,
        bankAccountNo: DataTypes.STRING,
        effectiveFromDate: {
            type : DataTypes.STRING,
            get()
            {
                try{
                let rawValue = this.getDataValue('effectiveFromDate')
                return rawValue ? DateCheckGet(rawValue) : null
                }
                catch(error)
                {
                throw new Error(error)
                }
            },
            set(rawValue) {
                try {
                
                rawValue = rawValue ? DateCheck(rawValue) : null
                this.setDataValue('effectiveFromDate', rawValue)
                
                
                } catch (error) {
                throw new Error(error);
                }
            }
        },
        effectivetillDate: {
            type : DataTypes.STRING,
            get()
            {
                try{
                let rawValue = this.getDataValue('effectivetillDate')
                return rawValue ? DateCheckGet(rawValue) : null
                }
                catch(error)
                {
                throw new Error(error)
                }
            },
            set(rawValue) {
                try {
                
                rawValue = rawValue ? DateCheck(rawValue) : null
                this.setDataValue('effectivetillDate', rawValue)
                
                
                } catch (error) {
                throw new Error(error);
                }
            }
        },
        accountStatus: DataTypes.INTEGER,
        userId: DataTypes.STRING,
        terminalId : {
            type : DataTypes.STRING,
            allowNull : false,
        },
        formCode: DataTypes.STRING

    }, {
        sequelize,
        modelName: 'lms_emp_bank_details',
        defaultScope : {
            where : {
              isActive : 1
            }
          }
    });
    return lms_emp_bank_details;
}