'use strict';
const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const basename = path.basename(__filename);
const config =  require('../../config');
const chalk = require('chalk');
const { sequelizeTransaction } = require('../services/sequelizeTransaction.service.js');
const warning = chalk.hex('#FFA500'); // Orange color
const error = chalk.hex('#ff0000'); // red color

const db = {};
const listOfTables = []
let sequelize;

if (config.use_env_variable) 
{
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} 
else 
{
  const logging = config.DB_LOGGING === "false" ? false : true
  const freezeTableName = config.DB_DEFINE_FREEZ_TABLENAME === "false" ? false : true
  const quoteIdentifiers = config.DB_DEFINE_QUOTE_IDENTIFIERS === "false" ? false : true

  sequelize = new Sequelize(
    config.DB_DATABASE, 
    config.DB_USERNAME, 
    config.DB_PASSWORD, 
    {
      host : config.DB_HOST,
      dialect : config.DB_DIALECT,
      port : config.DB_PORT,
      operatorsAliases: config.DB_OPERATORSALIASES,
      timezone: config.DB_TIMEZONE,
      pool: {
        max: Number(config.DB_POOL_MAX),
        min: Number(config.DB_POOL_MIN),
        idle: Number(config.DB_POOL_IDLE)
      },
      define: {
        freezeTableName,
        quoteIdentifiers
      },
      logging
    }
    );
}

const connectToDB =  () => 
{

  function consoleLog(databaseName, dbHost, environment, port, hrdb, hrDbHost)
{
    this.SERVER_ENVIRONMENT = environment
    this.SERVER_PORT = port
    this.DB_Name = databaseName
    this.DB_Host = dbHost
}
const host =`${config.DB_HOST}:${config.DB_PORT}`
const environment = config.NODE_ENV
const port = config.PORT

const consoleData = new consoleLog(config.DB_DATABASE, host, environment, port)

  sequelize.authenticate().then(()=>{
    console.table([consoleData])  
    //console.table(`DB CONNECTED TO \n ENVIRONMENT : ${warning(`${config.DB_DATABASE}`.toUpperCase())} \n HOST : ${warning(`${config.DB_HOST}:${config.DB_PORT}`)} `)
  })
  .catch((e)=>{
    const errorObject = JSON.stringify(e)
    if(JSON.parse(errorObject).parent.errno == -4073)
    {
      console.table(`${warning('Could not connect to DB(Network issue)💭, Trying again in 3 seconds...')}`)
      setTimeout(
        connectToDB,
        3000
      )
    }
    else if(JSON.parse(errorObject).parent.errno == -113)
    {
      console.table(`${warning('DB is not availbale in connected network💭, Please change network, still...Trying again in 3 seconds...')}`)
      setTimeout(
        connectToDB,
        3000
      )
    }
    else if(JSON.parse(errorObject).parent.errno == -101)
    {
      console.table(`${warning('No Internet connection💭, still...Trying again in 3 seconds...')}`)
      setTimeout(
        connectToDB,
        3000
      )
    }
    else if(JSON.parse(errorObject).parent.code == "ETIMEDOUT")
    {
      console.table(`${warning('Connection timed out💭, still...Trying again in 3 seconds...')}`)
      setTimeout(
        connectToDB,
        3000
      )
    }
    else if(JSON.parse(errorObject).parent.errno == -4078)
    {
      console.table(`${warning('Connection refused because of wrong IP address or Port...')}`)
    }
    else if(JSON.parse(errorObject).parent.errno == 1049)
    {
      console.table(`${warning('Could not connect because of wrong DB name...')}`)
    }
    else if(JSON.parse(errorObject).parent.errno == 1045)
    {
      console.table(`${warning('Could not connect because of wrong userName and password...')}`)
    }
    else
    {
      // console.log(JSON.stringify(e))
    }
    //console.log(JSON.parse(errorObject).parent.errno)
  })

} 

connectToDB()

fs
  .readdirSync(__dirname)
  .filter(file => {
    return (file.indexOf('.') !== 0) && (file !== basename) && (file.slice(-3) === '.js');
  })
  .forEach(file => {
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    listOfTables.push(model.name)
    db[model.name] = model;
  });
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;
module.exports = db;

//Develeopment functions

// This is for update of any columns in all the tables. Please be careful
const updateBusinessIdToRequired = async function(model)
{
  const transactionForData = await sequelizeTransaction()
  try{
    const data = await db[model].update({businessId : 1}, {transactionForData})
    // console.log(model, data)
    await transactionForData.commit()
  }
  catch(error)
  {
    // console.log(error)
    await transactionForData.rollback()
  }
}