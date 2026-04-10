'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class  lms_student_exam_doc_upload extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_student_exam_doc_upload.init({

        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        academicYear:DataTypes.STRING,
        departmentCode:DataTypes.STRING,
        graduationType:DataTypes.STRING,
        courseCode:DataTypes.STRING,
        streamCode:DataTypes.STRING,
        semester:DataTypes.STRING,
        studentId: DataTypes.STRING,
        class: DataTypes.STRING,
        section: DataTypes.STRING,
        examType: DataTypes.STRING,
        totalMarks: DataTypes.INTEGER,
        marksSecured: DataTypes.INTEGER,
        grade:DataTypes.STRING,
        uploadMarkSheet:DataTypes.STRING,
        remarks:DataTypes.STRING,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,

    }, {
        sequelize,
        modelName: 'lms_student_exam_doc_upload',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });
    lms_student_exam_doc_upload.associate = function (models) {
        lms_student_exam_doc_upload.belongsTo(models.lms_application_codes,
          {
            foreignKey: 'graduationType',
            as: 'graduationTypeValue',
            targetKey: 'applicationCode'
          }
        )
        lms_student_exam_doc_upload.belongsTo(models.lms_application_codes,
            {
              foreignKey: 'courseCode',
              as: 'courseCodeValue',
              targetKey: 'applicationCode'
            }
          )
          lms_student_exam_doc_upload.belongsTo(models.lms_application_codes,
            {
              foreignKey: 'semester',
              as: 'semesterCodeValue',
              targetKey: 'applicationCode'
            }
          )
          lms_student_exam_doc_upload.belongsTo(models.lms_application_codes,
            {
              foreignKey: 'class',
              as: 'classValue',
              targetKey: 'applicationCode'
            }
          )
          lms_student_exam_doc_upload.belongsTo(models.lms_application_codes,
            {
              foreignKey: 'section',
              as: 'sectionValue',
              targetKey: 'applicationCode'
            }
          )
          lms_student_exam_doc_upload.belongsTo(models.lms_application_codes,
            {
              foreignKey: 'examType',
              as: 'examvalue',
              targetKey: 'applicationCode'
            }
          )
          lms_student_exam_doc_upload.belongsTo(models.lms_department_master,
            {
              foreignKey: 'departmentCode',
              as: 'departmentvalue',
              targetKey: 'departmentCode'
            }
          )

    
      }

    return  lms_student_exam_doc_upload;
};





