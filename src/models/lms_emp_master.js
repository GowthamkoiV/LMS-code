'use strict';
// const { DateCheck } = require('../utils/date_validation')
// const { DateCheckGet } = require('../utils/date_formate_converter')
const moment = require('moment')
const {
    Model, DataTypes
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_emp_master extends Model {
        /**
         * helper method for defining associations. 
         * this method is not a part of sequelize lifecycle
         * the 'model/index' file will call this method automatically
         */
        static associations(models) {
            //define association here
        }
    };
    lms_emp_master.init({
        groupId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        organizationId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        institutionId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        employeeCode: DataTypes.STRING,
        employeeId: DataTypes.STRING,
        biometricCode: DataTypes.STRING,
        firstName: DataTypes.STRING,
        probationPeriod: DataTypes.INTEGER,
        probationaryExpiryDate: DataTypes.STRING,
        middleName: DataTypes.STRING,
        lastName: DataTypes.STRING,
        displayName: DataTypes.STRING,
        userType: DataTypes.STRING,
        employmentType: DataTypes.STRING,
        contractPeriod: DataTypes.INTEGER,
        contractExpiryDate: DataTypes.STRING,
        dateOfJoining: DataTypes.STRING,
        previousDepartment: DataTypes.STRING,
        previousDesignation: DataTypes.STRING,
        previousEmpCode: DataTypes.STRING,
        employeeGroup: DataTypes.STRING,
        employCategory: DataTypes.STRING,
        physicallyHandicapped: DataTypes.INTEGER,
        pfApplicable: DataTypes.INTEGER,
        pfNumber: DataTypes.STRING,
        attendanceApplicable: DataTypes.INTEGER,
        dateOfBirth: DataTypes.DATE,
        sex: DataTypes.INTEGER,
        maritalStatus: DataTypes.INTEGER,
        probationPeriod: DataTypes.INTEGER,
        confirmationDueOn: DataTypes.STRING,
        actuallyConfirmation: DataTypes.STRING,
        noticePeriod: DataTypes.INTEGER,
        dateOfResignation: DataTypes.STRING,
        dateOfLeaving: DataTypes.STRING,
        dateOfSeparation: DataTypes.STRING,
        dateOfTermination: DataTypes.STRING,
        costCenterCode: DataTypes.STRING,
        currentDepartment: DataTypes.STRING,
        currentDesignation: DataTypes.STRING,
        totalCtc: DataTypes.STRING,
        payCategory: DataTypes.STRING,
        emailId: DataTypes.STRING,
        leaveCategory: DataTypes.STRING,
        panNumber: DataTypes.STRING,
        mothertTongue: DataTypes.STRING,
        paymentMode: DataTypes.INTEGER,
        stdRegnId: DataTypes.STRING,
        uanNumber: DataTypes.INTEGER,
        fingerPrint: DataTypes.STRING,
        locationPosted: DataTypes.STRING,
        dateOfReJoining: DataTypes.STRING,
        medicalCheckCategory: DataTypes.STRING,
        medicalCheckStatus: DataTypes.STRING,
        exemptId: DataTypes.INTEGER,
        uidNumber: DataTypes.STRING,
        otAllowed: DataTypes.STRING,
        otCategory: DataTypes.STRING,
        pfRestrictedTo: DataTypes.INTEGER,
        employeeImage: DataTypes.STRING,
        esiNumber: DataTypes.INTEGER,
        mobileNumber: DataTypes.STRING,
        idProofNo: DataTypes.STRING,
        idProofType: DataTypes.STRING,
        pf1: DataTypes.STRING,
        pf2: DataTypes.STRING,
        formCode: DataTypes.STRING,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        esiApplicable: DataTypes.INTEGER,
        lwfApplicable: DataTypes.INTEGER,
        isMobileVerified: DataTypes.INTEGER,
        isEmailVerified: DataTypes.INTEGER,
        documentVerified: DataTypes.INTEGER,
        year: DataTypes.STRING






        // contractExpiryDate: {
        //     type: DataTypes.STRING,
        //     get() {
        //         try {
        //             let rawValue = this.getDataValue('contractExpiryDate')
        //             return rawValue ? DateCheckGet(rawValue) : null
        //         }
        //         catch (error) {
        //             throw new Error(error)
        //         }
        //     },
        //     set(rawValue) {
        //         try {

        //             rawValue = rawValue ? DateCheck(rawValue) : null
        //             this.setDataValue('contractExpiryDate', rawValue)


        //         } catch (error) {
        //             throw new Error(error);
        //         }
        //     }
        // },
        // dateOfJoining: {
        //     type: DataTypes.STRING,
        //     get() {
        //         try {
        //             let rawValue = this.getDataValue('dateOfJoining')
        //             return rawValue ? DateCheckGet(rawValue) : null
        //         }
        //         catch (error) {
        //             throw new Error(error)
        //         }
        //     },
        //     set(rawValue) {
        //         try {

        //             rawValue = rawValue ? DateCheck(rawValue) : null
        //             this.setDataValue('dateOfJoining', rawValue)


        //         } catch (error) {
        //             throw new Error(error);
        //         }
        //     }
        // },
        // dateOfResignation: {
        //     type: DataTypes.STRING,
        //     get() {
        //         try {
        //             let rawValue = this.getDataValue('dateOfResignation')
        //             return rawValue ? DateCheckGet(rawValue) : null
        //         }
        //         catch (error) {
        //             throw new Error(error)
        //         }
        //     },
        //     set(rawValue) {
        //         try {

        //             rawValue = rawValue ? DateCheck(rawValue) : null
        //             this.setDataValue('dateOfResignation', rawValue)


        //         } catch (error) {
        //             throw new Error(error);
        //         }
        //     }
        // },
        // dateOfLeaving: {
        //     type: DataTypes.STRING,
        //     get() {
        //         try {
        //             let rawValue = this.getDataValue('dateOfLeaving')
        //             return rawValue ? DateCheckGet(rawValue) : null
        //         }
        //         catch (error) {
        //             throw new Error(error)
        //         }
        //     },
        //     set(rawValue) {
        //         try {

        //             rawValue = rawValue ? DateCheck(rawValue) : null
        //             this.setDataValue('dateOfLeaving', rawValue)


        //         } catch (error) {
        //             throw new Error(error);
        //         }
        //     }
        // },
        // dateOfSeparation: {
        //     type: DataTypes.STRING,
        //     get() {
        //         try {
        //             let rawValue = this.getDataValue('dateOfSeparation')
        //             return rawValue ? DateCheckGet(rawValue) : null
        //         }
        //         catch (error) {
        //             throw new Error(error)
        //         }
        //     },
        //     set(rawValue) {
        //         try {

        //             rawValue = rawValue ? DateCheck(rawValue) : null
        //             this.setDataValue('dateOfSeparation', rawValue)


        //         } catch (error) {
        //             throw new Error(error);
        //         }
        //     }
        // },
        // dateOfTermination: {
        //     type: DataTypes.STRING,
        //     get() {
        //         try {
        //             let rawValue = this.getDataValue('dateOfTermination')
        //             return rawValue ? DateCheckGet(rawValue) : null
        //         }
        //         catch (error) {
        //             throw new Error(error)
        //         }
        //     },
        //     set(rawValue) {
        //         try {

        //             rawValue = rawValue ? DateCheck(rawValue) : null
        //             this.setDataValue('dateOfTermination', rawValue)


        //         } catch (error) {
        //             throw new Error(error);
        //         }
        //     }
        // },
        // dateOfReJoining: {
        //     type: DataTypes.STRING,
        //     get() {
        //         try {
        //             let rawValue = this.getDataValue('dateOfReJoining')
        //             return rawValue ? DateCheckGet(rawValue) : null
        //         }
        //         catch (error) {
        //             throw new Error(error)
        //         }
        //     },
        //     set(rawValue) {
        //         try {

        //             rawValue = rawValue ? DateCheck(rawValue) : null
        //             this.setDataValue('dateOfReJoining', rawValue)


        //         } catch (error) {
        //             throw new Error(error);
        //         }
        //     }
        // },


    }, {
        sequelize,
        modelname: 'lms_emp_master',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });

    lms_emp_master.associate = function (models) {
        lms_emp_master.belongsTo(models.lms_application_codes, {
            foreignKey: "sex",
            as: "genderDetails",
            targetKey: "applicationCode"
        })

        lms_emp_master.belongsTo(models.lms_department_master, {
            foreignKey: "currentDepartment",
            as: "getDeptDetails",
            targetKey: "departmentCode"
        })

        lms_emp_master.belongsTo(models.lms_application_codes, {
            foreignKey: "userType",
            as: "getRoleTypeValue",
            targetKey: "applicationCode"
        })
        lms_emp_master.belongsTo(models.lms_application_codes, {
            foreignKey: "currentDesignation",
            as: "getDesgDetails",
            targetKey: "applicationCode"
        })
        lms_emp_master.belongsTo(models.lms_application_codes, {
            foreignKey: "employmentType",
            as: "getempTypeDetails",
            targetKey: "applicationCode"
        })
        lms_emp_master.belongsTo(models.lms_application_codes, {
            foreignKey: "idProofType",
            as: "getIdProof",
            targetKey: "applicationCode"
        })

        lms_emp_master.belongsTo(models.lms_application_codes, {
            foreignKey: "employeeGroup",
            as: "getEmpGroup",
            targetKey: "applicationCode"
        })

        // hrmemployeemaster.hasMany(models.hrmempercodewise, {
        //     sourceKey: "employeeCode",
        //     as: "salaryComponents",
        //     foreignKey: "empCode"
        // })

        lms_emp_master.belongsTo(models.lms_emp_bank_details, {
            foreignKey: "employeeCode",
            as: "getEmpBankDetails",
            targetKey: "employeeCode"
        })

        lms_emp_master.belongsTo(models.AttendanceLogs, {
            foreignKey: "biometricCode",
            as: "getDetails",
            targetKey: "EmployeeId"
        })

        lms_emp_master.belongsTo(models.lms_user, {
            foreignKey: "employeeId",
            as: "getEmpLogin",
            targetKey: "loginId"
        })

        lms_emp_master.belongsTo(models.lms_student_subject_link, {
            foreignKey: "stdRegnId",
            as: "getSubjectList",
            targetKey: "studentId"
        })
    }
    return lms_emp_master;
};