'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class lms_document_upload extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    };
    lms_document_upload.init({

        organizationId: DataTypes.INTEGER,
        groupId: DataTypes.INTEGER,
        institutionId: DataTypes.INTEGER,
        documentId: DataTypes.STRING,
        topicName: DataTypes.STRING,
        contentType: DataTypes.STRING,
        thumbNailImage: DataTypes.STRING,
        documentName: DataTypes.STRING,
        filePath: DataTypes.STRING,
        fileType: DataTypes.STRING,
        sourceType: DataTypes.STRING,
        userId: DataTypes.STRING,
        terminalId: DataTypes.STRING,
        formCode: DataTypes.STRING,
        isActive: DataTypes.INTEGER,
        isDelete: DataTypes.INTEGER,
        topicCode: DataTypes.STRING,
        topicId: DataTypes.INTEGER,
        encrypt_bin_file: DataTypes.STRING,
        encrypt_index_file: DataTypes.STRING,
        foldercodevalue: DataTypes.STRING,
    }, {
        sequelize,
        modelName: 'lms_document_upload',
        defaultScope: {
            where: {
                isActive: 1
            }
        }
    });
    lms_document_upload.associate = (models) => {
        lms_document_upload.belongsTo(models.lms_application_codes, {
            foreignKey: "documentName",
            as: "getDocName",
            targetKey: "applicationCode"
        })
        lms_document_upload.belongsTo(models.lms_application_codes, {
            foreignKey: "contentType",
            as: "contentdetails",
            targetKey: "applicationCode"
        })


    };

    return lms_document_upload;
};





