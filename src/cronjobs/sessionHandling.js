"use strict";
const model = require('../models/index');
const Sequelize = require("sequelize");
const Op = Sequelize.Op;
const httpStatus = require('http-status');
let { sequelizeTransaction } = require("../services/sequelizeTransaction.service");
const { sequelize } = require('../models/index');
const moment = require('moment')

setInterval(async () => {
    logoutInActiveUsers();
}, 5000)

async function logoutInActiveUsers(){
    const inActivityTimeInterval = 1;
    const currentTime = moment().format("YYYY-MM-DD HH:mm:ss");
    const inActivityThresholdTime = moment().subtract(inActivityTimeInterval, "m").format("YYYY-MM-DD HH:mm:ss");

    const logoutUsers = await model.user_session_log.update({
        logoutTime: currentTime,
    },
    {
        where: {
            [Op.and]: [
                { logoutTime: { [Op.is]: null }, },
                { device: "W" },
                sequelize.where(sequelize.col("lastAccessTime"), "<", inActivityThresholdTime),
            ]
        },
        raw: true,
    })

}