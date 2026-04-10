const dotenv = require('dotenv');
const path = require('path');
// const rath = path.join(`/environment_variables/lms_dev.env`)
const rath = path.join( `/environment_variables/${process.env.NODE_ENV}.env`)
const sath = path.join(__dirname, rath)
dotenv.config({
    path: sath,
});


module.exports = {
    TOKEN_KEY: process.env.TOKEN_KEY,
    NODE_ENV: process.env.NODE_ENV,
    HOST: process.env.HOST,
    PORT: process.env.PORT,
    DB_USERNAME: process.env.DB_USERNAME,
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_DATABASE: process.env.DB_DATABASE,
    DB_HOST: process.env.DB_HOST,
    DB_DIALECT: process.env.DB_DIALECT,
    DB_OPERATORSALIASES: process.env.DB_OPERATORSALIASES,
    DB_TIMEZONE: process.env.DB_TIMEZONE,
    DB_POOL_MAX: process.env.DB_POOL_MAX,
    DB_POOL_MIN: process.env.DB_POOL_MIN,
    DB_POOL_IDLE: process.env.DB_POOL_IDLE,
    DB_DEFINE_FREEZ_TABLENAME: process.env.DB_DEFINE_FREEZ_TABLENAME,
    DB_DEFINE_QUOTE_IDENTIFIERS: process.env.DB_DEFINE_QUOTE_IDENTIFIERS,
    DB_LOGGING: process.env.DB_LOGGING,
    DB_PORT: process.env.DB_PORT,
    GHEALTH_DATABASE: process.env.GHEALTH_DATABASE,
    LAB_CC_EMAIL: process.env.LAB_CC_EMAIL,
    SEND_GRID_API: process.env.SEND_GRID_API,
    SEND_GRID_API_MPO: process.env.SEND_GRID_API_MPO,
    FILE_STORAGE: process.env.FILE_STORAGE,
    MAILGUN_DEFAULT_FROM: process.env.MAILGUN_DEFAULT_FROM,
    MAILGUN_DEFAULT_CC: process.env.MAILGUN_DEFAULT_CC,
    MAILGUN_PRIVATE_API_KEY: process.env.MAILGUN_PRIVATE_API_KEY,
    MAILGUN_PUBLIC_API_KEY: process.env.MAILGUN_PUBLIC_API_KEY,
    MAILGUN_DOMAIN_NAME: process.env.MAILGUN_DOMAIN_NAME,
    PINELAB_CONFIG: process.env.PINELAB_CONFIG,
    PINELAB_URL: process.env.PINELAB_URL,
    FREECHARGE_URL: process.env.FREECHARGE_URL,
    FREECHARGE_TOKEN: process.env.FREECHARGE_TOKEN,
    FREECHARGE_MERCHANT_ID: process.env.FREECHARGE_MERCHANT_ID,
    BIO_METRIC_DB: process.env.BIO_METRIC_DB,
    BIO_METRIC_HOST: process.env.BIO_METRIC_HOST,
    BIO_METRIC_USER: process.env.BIO_METRIC_USER,
    BIO_METRIC_PASS: process.env.BIO_METRIC_PASS,
    BIO_METRIC_DIALECT: process.env.BIO_METRIC_DIALECT,
    ENCRYPTION_KEY: process.env.ENCRYPTION_KEY,
    IV: process.env.IV,
    PASSWORD_RESET_SCREEN_PATH: 'reset-password'
}
