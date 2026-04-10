'use strict';
const Sequelize = require("sequelize");
const config = require('../../config.js')
const sql = require('mssql')
// const sequelizeTransaction = async (timeOut = 1000) => {
const sequelizeTransaction = async () => {
    try {
        const db = new Sequelize(
            config.DB_DATABASE,
            config.DB_USERNAME,
            config.DB_PASSWORD,

            {
                host: config.DB_HOST,
                dialect: config.DB_DIALECT,
                port: config.DB_PORT,
                timezone: config.DB_TIMEZONE,
                dialectOptions: {
                    // options: {
                    //   requestTimeout:  timeOut
                    // }
                },
                retry: {
                    match: [
                        Sequelize.ConnectionError,
                        Sequelize.ConnectionAcquireTimeoutError,
                        Sequelize.TimeoutError,
                        /Deadlock/i,
                    ],
                    max: 3,
                    backoffBase: 1000,
                    backoffExponent: 1.5
                },
                pool: {
                    max: 10,
                    min: 0,
                    idle: 1000
                },

            });
        const transaction = await db.transaction(
            {
                autocommit: false,
                isolationLevel: Sequelize.Transaction.ISOLATION_LEVELS.REPEATABLE_READ,
                //isolationLevel: Sequelize.Transaction.READ_UNCOMMITTED || "READ UNCOMMITTED"
            }
        )
        return transaction
    }
    catch (error) {
        // console.log(error)
    }

};

const bioMetricTransaction = async () => {
    // for ms-sql connection this....
   // if (config.BIO_METRIC_DIALECT.toLocaleLowerCase() == "mssql") { // toLocaleLowerCase not supporting in server
    if(config.BIO_METRIC_DIALECT== "mssql"){
        const db = new sql.ConnectionPool(
            {
                database: config.BIO_METRIC_DB,
                user: config.BIO_METRIC_USER,
                password: config.BIO_METRIC_PASS,
                server: config.BIO_METRIC_HOST,
                options: {
                    encrypt: false,
                },
            }
        )

        return await db.connect()

    } else {
        // for other like mysql ....
        
        return await new Sequelize(
            config.BIO_METRIC_DB,
            config.BIO_METRIC_USER,
            config.BIO_METRIC_PASS,
            {
                "host": config.BIO_METRIC_HOST,
                "dialect": config.BIO_METRIC_DIALECT,
                logging: false,
                dialectOptions: {
                    encrypt: false,
                },
                pool: {
                    max: 10,
                    min: 0,
                    idle: 1000
                },
            },
        )

    }
}

module.exports = { sequelizeTransaction, bioMetricTransaction };
