const jwt = require("jsonwebtoken");
const Account = require("../models/auth.model");

async function authMiddleware(req, res, next) {
    try {
        const token = req.cookies ? req.cookies.accesstoken : null;

        if (!token) {
            return res.status(401).json({
                message: "Authentication required. Please log in."
            });
        }

        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (jwtError) {
            if (jwtError.name === "TokenExpiredError") {
                return res.status(401).json({
                    message: "Access token has expired. Please log in again."
                });
            }
            return res.status(401).json({
                message: "Invalid access token. Authentication failed."
            });
        }

        if (!decoded || !decoded.id) {
            return res.status(401).json({
                message: "Invalid token payload."
            });
        }

        const user = await Account.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({
                message: "Account associated with this token no longer exists."
            });
        }

        req.user = {
            id: user._id.toString(),
            username: user.username,
            email: user.email
        };

        next();

    } catch (error) {
        console.error("Auth Middleware Error:", error);
        return res.status(500).json({
            message: "Internal server error during authentication."
        });
    }
}

module.exports = authMiddleware;
