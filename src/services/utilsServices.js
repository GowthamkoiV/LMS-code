
const Model = require('../models/index');
const Sequelize = require("sequelize")
const Op = Sequelize.Op;


exports.getRemoteAddres = async(req) =>{
    const ip = req?.headers?.['x-forwarded-for'] || req?.socket?.remoteAddress;
    // console.log(ip)
    const RawAdd = ip?.split(":");
    return RawAdd?.['3'];
}