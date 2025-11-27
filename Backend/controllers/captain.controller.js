const { validationResult } = require("express-validator");
const captainService = require("../services/captain.service");
const captainModel = require("../models/captain.model");

exports.registerCaptain = async (req, res) => {
    try {
        // Validate inputs
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { fullname, email, password, vehicle } = req.body;

        // Check if captain already exists
        const isCaptainExists = await captainService.findCaptainByEmail(email);
        if (isCaptainExists) {
            return res.status(409).json({ message: "Captain with this email already exists" });
        }

        // Hash password
        const hashedPassword = await captainModel.hashPassword(password);

        // Create captain
        const captain = await captainService.createCaptain({
            firstname: fullname.firstname,
            lastname: fullname.lastname,
            email: email,
            password: hashedPassword,
            color: vehicle.color,
            plate: vehicle.plate,
            capacity: vehicle.capacity,
            vehicleType: vehicle.vehicleType
        });

        // Generate token
        const token = captain.generateAuthToken();

        return res.status(201).json({
            message: "Captain registered successfully",
            captain,
            token
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Something went wrong",
            error: error.message
        });
    }
};
