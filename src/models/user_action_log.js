'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class user_action_log extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };

  user_action_log.init({
    loginId : DataTypes.STRING,
    sessionId : DataTypes.STRING,
    loginTime : DataTypes.STRING,
    requestTime : DataTypes.STRING,
    requestPath : DataTypes.STRING,
    requestBody : DataTypes.JSON,
    formCode : DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'user_action_log',
  });
  return user_action_log;
};