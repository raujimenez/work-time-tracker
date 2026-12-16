require('dotenv').config();
const jwt = require('jsonwebtoken');

const secret = process.env.JWT_SECRET;
if (!secret) {
    console.error('JWT_SECRET is not set; copy template.env to .env and fill it in');
    process.exit(1);
}

const signToken = (userId) =>
    jwt.sign({ sub: userId }, secret, { algorithm: 'HS256', expiresIn: process.env.JWT_EXPIRES_IN || '12h' });

// Requires "Authorization: Bearer <token>"; sets req.userId.
const requireAuth = (req, res, next) => {
    const header = req.headers.authorization || '';
    const match = header.match(/^Bearer +(.+)$/i);
    if (!match) {
        return res.status(401).json({ status: 'error', error: 'unauthorized' });
    }
    try {
        const payload = jwt.verify(match[1], secret, { algorithms: ['HS256'] });
        if (payload.sub === undefined || payload.exp === undefined) {
            throw new Error('missing claims');
        }
        req.userId = payload.sub;
        return next();
    } catch (e) {
        return res.status(401).json({ status: 'error', error: 'unauthorized' });
    }
};

module.exports = { signToken, requireAuth };
