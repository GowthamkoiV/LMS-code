'use strict';
const { DECIMAL } = require('sequelize');
const {
    Model, DataTypes
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_emp_leave_process extends Model {
        /**
         * helper method for defining associations.
         * this method is not a part of Sequelize lifecycle
         * this 'model/index' file will call this method automatically
         */
        static associations(models) {
            //define association here
        }
    };
    lms_emp_leave_process.init({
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
        calendarYear: DataTypes.INTEGER,
        creditType: DataTypes.INTEGER,
        employeeCode: DataTypes.STRING,
        leaveCode: DataTypes.STRING,
        balanceLeave:DataTypes.DECIMAL,
        departmentCode:DataTypes.STRING,
        leaveDescription: DataTypes.STRING,
        noOfLeaves: DataTypes.INTEGER,
        employeeType: DataTypes.STRING,
        process: DataTypes.INTEGER,
        userId: DataTypes.STRING,
        terminalId : {
            type : DataTypes.STRING,
            allowNull : true,
        },
        formName: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER

    }, {
        sequelize,
        modelName: 'lms_emp_leave_process',
        defaultScope : {
            where : {
              isActive : 1
            }
          }
    });
    // hrmempleaveprocess.associate = (models) => {

    //     hrmempleaveprocess.belongsTo(
    //       models.hrmleaveapplication,
    //       {
    //         foreignKey: 'employeeCode',
    //         as: 'getLeaveDetails',
    //         targetKey: 'employeeCode'
    //       }
    //     )

    //     // hrmempleaveprocess.belongsTo(
    //     //   models.hrmleaveapplication,
    //     //   {
    //     //     foreignKey: 'leaveCode',
    //     //     as: 'getLeaveNames',
    //     //     targetKey: 'leaveType'
    //     //   }
    //     // )

    //     // lms_emp_leave_process.belongsTo(
    //     //   models.hrmempleaverules,
    //     //   {
    //     //     foreignKey: 'leaveCode',
    //     //     as: 'getLeavesValues',
    //     //     targetKey: 'leaveCode'
    //     //   }
    //     // )

    //   }
    return lms_emp_leave_process;
}