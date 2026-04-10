const model = require('../models/index');
const moment = require('moment/moment');
const routesToSkipList = new Set([
    "/session-status",
])

// NOT ASYNC FOR LESS DELAY
const logUserActivity = () => {
 return function (req, res, next) {

    try{

        // SKIPPING LOGGING ROUTES
        if(routesToSkipList.has(req.url)){
            next();
            return
        }


        let loginId = "PUBLIC", sessionId = "PUBLIC";

        if(req.user?.loginId && req.user?.sessionId){
            loginId = req.user.loginId;
            sessionId = req.user.sessionId;
        }
        
        const currentTime = moment().format("YYYY-MM-DD HH:mm:ss");

        // const logUserData = model.user_action_log.create({
        //     loginId,
        //     sessionId,
        //     requestTime: currentTime,
        //     requestPath: req.url,
        //     requestBody: req.body,
        //     formCode: req.headers?.["formCode"],

        // });

        next();
    }
    catch(error){
        // console.log(error);
        next();
    }

 }
}
module.exports = { logUserActivity };