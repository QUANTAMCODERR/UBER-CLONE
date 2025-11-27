const captainModel = require('../models/captain.model');
const bcrypt = require("bcrypt");

// FIND captain by email
module.exports.findCaptainByEmail = async (email) => {
    return await captainModel.findOne({ email });
};

// CREATE CAPTAIN
module.exports.createCaptain = async ({
    firstname,
    lastname,
    email,
    password,
    color,
    plate,
    capacity,
    vehicleType
}) => {

    if (!firstname || !lastname || !email || !password || !plate || !color || !capacity || !vehicleType) {
        throw new Error("All fields are required");
    }

    // hash password here
    const hashedPassword = await bcrypt.hash(password, 10);

    const captain = await captainModel.create({
        fullname: { firstname, lastname },
        email,
        password: hashedPassword,
        vehicle: {
            color,
            plate,
            capacity,
            vehicleType
        }
    });

    return captain;
};
