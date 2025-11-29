const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const blacklistTokenModel = require("../models/blacklistToken.model");
const captainModel = require("../models/captain.model");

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

        const isBlacklisted = await blacklistTokenModel.findOne({ token: token });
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


module.exports.authCaptain = async (req, res, next) => {
    const token = req.cookies.token || (req.headers.authorization ? req.headers.authorization.split(" ")[1] : null);

    if (!token) {
        return res.status(401).json({ message: "Access denied. No token provided." });
    }   

    const isBlacklisted = await blacklistTokenModel.findOne({ token: token });
    if (isBlacklisted) {
        return res.status(401).json({ message: "Token has been revoked." });
    }   

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const captain = await captainModel.findById(decoded._id);
        req.captain = captain;
        next();
    }catch (error){
        res.status(401).json({ message: "Unauthorized access." });
    }


}