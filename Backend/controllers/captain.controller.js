const { validationResult } = require("express-validator");
const captainService = require("../services/captain.service");
const captainModel = require("../models/captain.model");
const blacklistTokenModel = require("../models/blacklistToken.model");

// REGISTER CAPTAIN
exports.registerCaptain = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { fullname, email, password, vehicle } = req.body;

        // Check if captain already exists
        const existingCaptain = await captainService.findCaptainByEmail(email);
        if (existingCaptain) {
            return res.status(409).json({ message: "Captain with this email already exists" });
        }

        // Create Captain (password hashing happens inside service file)
        const captain = await captainService.createCaptain({
            firstname: fullname.firstname,
            lastname: fullname.lastname,
            email,
            password,  // send plain password here
            color: vehicle.color,
            plate: vehicle.plate,
            capacity: vehicle.capacity,
            vehicleType: vehicle.vehicleType
        });

        const token = captain.generateAuthToken();

        return res.status(201).json({
            message: "Captain registered successfully",
            captain,
            token
        });

    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong",
            error: error.message
        });
    }
};

// LOGIN CAPTAIN
exports.loginCaptain = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password } = req.body;

        const captain = await captainModel.findOne({ email }).select("+password");
        if (!captain) {
            return res.status(404).json({ message: "Captain not found" });
        }

        const isMatch = await captain.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid password" });
        }

        const token = captain.generateAuthToken();
        res.cookie("token", token);

        return res.status(200).json({ token, captain });

    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong",
            error: error.message
        });
    }
};

// GET CAPTAIN PROFILE
exports.getCaptainProfile = async (req, res) => {
    return res.status(200).json({ captain: req.captain });
};

// LOGOUT CAPTAIN
exports.logoutCaptain = async (req, res) => {
    try {
        const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

        if (token) {
            await blacklistTokenModel.create({ token });
        }

        res.clearCookie("token");
        return res.status(200).json({ message: "Logged out successfully" });

    } catch (error) {
        return res.status(500).json({ message: "Something went wrong", error: error.message });
    }
};
