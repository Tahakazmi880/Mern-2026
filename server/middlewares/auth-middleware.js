const jwt = require('jsonwebtoken');
const User = require('../models/user-model');

// Middleware to verify JWT token
const authMiddleware = async (req, res, next) => {
    try {
        // Get token from cookie or header
        let token = req.cookies.token;

        if (!token) {
            const authHeader = req.header('Authorization');
            if (authHeader) {
                token = authHeader.replace('Bearer ', '').trim();
            }
        }

        if (!token) {
            return res.status(401).json({
                message: "Access denied. No token provided."
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);


        // Get user from database
        const user = await User.findById(decoded.userId).select('-password');

        if (!user) {
            return res.status(401).json({
                message: "User not found. Invalid token."
            });
        }

        // Attach user to request object
        req.user = user;
        req.userId = decoded.userId;
        req.token = jwtToken;

        next();
    } catch (error) {
        console.log('Auth Middleware Error:', error);
        return res.status(401).json({
            message: "Invalid token. Authentication failed."
        });
    }
};

module.exports = authMiddleware;
