const bcryptjs = require('bcryptjs')
const Cryptr = require("cryptr")
const cryptr = new Cryptr(process.env.PASSWORD_ENCRYPT_KEY);


const GENERATE_RANDOM_PASSWORD_HASH = async (data)=>{

    const randomstring = Math.random().toString(36).slice(-8);
    const password = randomstring
    const encPassword = cryptr.encrypt(password)
    const salt = await bcryptjs.genSalt(10)
    const hashedPassword = await bcryptjs.hash(password, salt);

    return {encPassword, hashedPassword, randomPass : password}
}

module.exports = {GENERATE_RANDOM_PASSWORD_HASH}