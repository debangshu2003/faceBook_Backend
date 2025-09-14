const jwt = require('jsonwebtoken')

const jwtAuthMiddleware = (req, res, next) => {
    // first check request headers  has authorization or not
    const authorization = req.headers.authorization;
    // console.log('Authorization Header:', authorization);
    // if (!authorization) return res.status(401).json({ error: 'Token Not found' })
  if (!authorization || typeof authorization !== 'string') {
  return res.status(401).json({ error: 'Invalid Authorization Header' });
}

if (!authorization.startsWith('Bearer ')) {
  return res.status(401).json({ error: 'Unauthorized' });
}

const token = authorization.split(' ')[1];
if (!token) {
  return res.status(401).json({ error: 'Token Missing' });
}
    // Extract the jwt token from the request headers
    // const token = authorization.splite(' ')[1];
    // if (!token) return res.status(401).json({ error: 'Unauthorized' })
    try {
        //Verify the JWT token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // console.log("Decoded JWT payload:", decoded);

        // Attach user information to the request object
        req.user = decoded
        next();
    } catch (err) {
        console.error(err);
        res.status(401).json({ errpr: 'Invalid token' })
    }
}

// Function to generate JWT token
const generateToken = (userData) => {
    return jwt.sign({ userData }, process.env.JWT_SECRET, { expiresIn: 30000 })
}

module.exports = { jwtAuthMiddleware, generateToken }