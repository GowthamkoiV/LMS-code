'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_syllabus_mcq_details extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_syllabus_mcq_details.init({

        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        syllabusId: DataTypes.STRING,
        questionId: DataTypes.STRING,
        questions: DataTypes.STRING,
        options: DataTypes.JSON,
        questionImage:DataTypes.STRING,
        remarksImage:DataTypes.STRING,
        contentType:DataTypes.STRING,
        answer: DataTypes.STRING,
        remarks: DataTypes.STRING,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDeleted: DataTypes.INTEGER,
        topicCode: DataTypes.STRING,
    }, {
        sequelize,
        modelName: 'lms_syllabus_mcq_details',
        // defaultScope: {
        //     where: {
        //         isActive: 1
        //     }
        // }
    });
    return lms_syllabus_mcq_details;
};





