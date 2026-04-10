const jwt = require('jsonwebtoken');
const { TOKEN_KEY } = require('../../config'); // Your secret key

const authenticateToken = ()=>{
 return async function (req, res, next) {
  const token = req.header('Authorization');
  if (!token) return res.status(401).send('Access denied.');
  const words = token.split(' ')
  jwt.verify(words[1], TOKEN_KEY, (err, user) => {
    if (err) 
    return res.status(403).send('Invalid token.');
    req.user = user; // Store the authenticated user in the request object
    next();
  });
 }
}
module.exports = { authenticateToken };