'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class user_session_log extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };

  user_session_log.init({
    loginId : DataTypes.STRING,
    device : DataTypes.STRING,
    sessionId : DataTypes.STRING,
    loginTime : DataTypes.STRING,
    lastAccessTime : DataTypes.STRING,
    logoutTime : DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'user_session_log',
  });
  return user_session_log;
};