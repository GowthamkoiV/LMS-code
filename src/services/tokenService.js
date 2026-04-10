const config = require('../../config');
const jwt = require('jsonwebtoken');
const TOKEN_SECRET = config.TOKEN_KEY;

function getTokenAndUserAgentFromRequest(req) {
  const user_agent = req.headers["user_agent"];
  const token = req.headers['authorization']?.split(' ')?.[1];
  return {
    user_agent,
    token,
  }
}

function getTokenSecret(user_agent, terminalId) {
  // let MORE_SECURE_TOKEN='';
  //   if (user_agent == 'mobile') {
  //     MORE_SECURE_TOKEN = `${TOKEN_SECRET}`
  //   } else {
  //     MORE_SECURE_TOKEN = `${terminalId}${TOKEN_SECRET}`
  //   };

  return TOKEN_SECRET;
}

async function generateAuthToken(req, payload) {
  const { user_agent } = getTokenAndUserAgentFromRequest(req);
  let TOKEN_SECRET = getTokenSecret(user_agent);
  
  const token = await jwt.sign(payload, TOKEN_SECRET);
  return token;

}

async function getTokenData(req, terminalId) {

  const { user_agent, token } = getTokenAndUserAgentFromRequest(req);

  let TOKEN_SECRET = getTokenSecret(user_agent, terminalId);
  const tokenData = await jwt.verify(token, TOKEN_SECRET);

  return tokenData;
}

module.exports = {
  getTokenData, generateAuthToken,
}