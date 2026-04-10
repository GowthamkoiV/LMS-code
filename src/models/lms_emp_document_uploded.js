'use strict';
const {
    Model, DataTypes
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_emp_document_uploded extends Model {
        /**
         * helper method for defining associations.
         * this method is not a part of Sequelize lifecycle
         * this 'model/index' file will call this method automatically
         */
        static associations(models) {
            //define association here
        }
    };
    lms_emp_document_uploded.init({
        organizationId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        institutionId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        employeeCode: DataTypes.STRING,
        serialNumber:DataTypes.INTEGER,
        documentType: DataTypes.STRING,
        docName: DataTypes.STRING,
        documentDesc: DataTypes.STRING,
        documentName: DataTypes.STRING,
        approvalStatus: DataTypes.STRING,
        approvalType: DataTypes.STRING,
        approvalBy: DataTypes.STRING,
        formCode: DataTypes.STRING,
        userId: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.STRING,
        terminalId: DataTypes.STRING,

    }, {
        sequelize,
        modelName: 'lms_emp_document_uploded',
        // defaultScope: {
        //     where: {
        //         isActive: 1
        //     }
        // }
    });
    lms_emp_document_uploded.associate = (models) => {
        lms_emp_document_uploded.belongsTo(models.lms_application_codes, {
            foreignKey: "docName",
            as: "getDocName",
            targetKey: "applicationCode"
        })

    };
    return lms_emp_document_uploded;
}