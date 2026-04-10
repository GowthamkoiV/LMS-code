const model = require('../models/index');
const moment = require('moment');
exports.logoutUserSession = async (sessionId, loginId, user_agent) => {

    const currentTime = moment().format("YYYY-MM-DD HH:mm:ss");
    const sessionUpdate = await model.user_session_log.update({
        logoutTime: currentTime,
    },
    {
        where: {
            device: (user_agent == "mobile") ? "M": "W",
            sessionId: sessionId,
            loginId: loginId,
        }
    });

    return sessionUpdate;
}