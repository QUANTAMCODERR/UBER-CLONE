const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

module.exports.authUser = async (req, res, next) => {
    try {
        // Get token from cookie OR authorization header
        const tokenFromCookie = req.cookies.token;
        const tokenFromHeader = req.headers.authorization
            ? req.headers.authorization.split(" ")[1]
            : null;

        const token = tokenFromCookie || tokenFromHeader;

        // If no token found
        if (!token) {
            return res
                .status(401)
                .json({ message: "Access denied. No token provided." });
        }

        const isBlacklisted = await userModel.findOne({ token: token });
        if (isBlacklisted) {
            return res.status(401).json({ message: "Token has been revoked." });
        }

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Get user from DB
            const user = await userModel.findById(decoded._id);

            if (!user) {
                return res.status(401).json({ message: "User not found." });
            }

            // Attach user to req object
            req.user = user;

            next();
        }catch (error) {
            return res.status(401).json({ message: "Unauthorized access." });
        }
    };
