'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_document_upload_sub_topics extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_document_upload_sub_topics.init({
        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        documentId: DataTypes.STRING,
        topicCode: DataTypes.STRING,
        topicId: DataTypes.INTEGER,
        subTopicId: DataTypes.INTEGER,
        subTopicName: DataTypes.STRING,
        thumbNailImage: DataTypes.STRING,
        oldSubTopicid: DataTypes.STRING,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDelete: DataTypes.INTEGER,
        startTime: DataTypes.STRING,
        endTime: DataTypes.STRING
    },
        {
            sequelize,
            modelName: 'lms_document_upload_sub_topics',
            // defaultScope: {
            //     where: {
            //         isActive: 1
            //     }
            // }
        });


    return lms_document_upload_sub_topics;
}