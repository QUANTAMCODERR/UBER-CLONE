import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CaptainDataContext } from "../context/CaptainContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CaptainSignup = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  // Vehicle info
  const [vehicleColor, setVehicleColor] = useState("");
  const [vehiclePlate, setVehiclePlate] = useState("");
  const [vehicleCapacity, setVehicleCapacity] = useState("");
  const [vehicleType, setVehicleType] = useState("Auto"); // default option

  const { captain, setCaptain } = useContext(CaptainDataContext);

  const submitHandler = async (e) => {
    e.preventDefault();

    const captaindata = {
      fullname: {
        firstname: firstName,
        lastname: lastName,
      },
      email,
      password,
      vehicle: {
        color: vehicleColor,
        plate: vehiclePlate,
        capacity: vehicleCapacity,
        vehicleType: vehicleType, // should now be one of ['car','motorcycle','auto']
      },
    };

    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/captain/register`,
      captaindata
    );
    if (response.status === 201) {
      const data = response.data;
      localStorage.setItem("token", data.token); // Save token to localStorage
      navigate("/captain-home");
      // Clear form fields
      setEmail("");
      setPassword("");
      setFirstName("");
      setLastName("");
      setVehicleColor("");
      setVehiclePlate("");
      setVehicleCapacity("");
      setVehicleType("Auto");
    }
  };

  return (
    <div className="px-5 h-screen flex flex-col justify-between">
      <div>
        <img
          className="w-24"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBwKKtljUlhsADs-8uWgaQ5i0_D_3kh594nnvkG5FCJsY4gERJYXPk9JT8u30R4kdV4Kg&usqp=CAU"
          alt="Uber Logo"
        />

        <form onSubmit={submitHandler}>
          {/* Full Name */}
          <h3 className="text-sm font-semibold mt-5 mb-3">
            What's our Captain's Name?
          </h3>
          <div className="flex gap-2">
            <input
              className="bg-gray-200 rounded px-4 py-2 w-1/2 placeholder:text-xs placeholder:font-semibold"
              type="text"
              required
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <input
              className="bg-gray-200 rounded px-4 py-2 w-1/2 placeholder:text-xs placeholder:font-semibold"
              type="text"
              required
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          {/* Email */}
          <h3 className="text-sm font-semibold mt-5 mb-2">Email</h3>
          <input
            className="bg-gray-200 rounded px-4 py-2 w-full mb-5 placeholder:text-xs placeholder:font-semibold"
            type="email"
            required
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <h3 className="text-sm font-semibold mb-2">Password</h3>
          <input
            className="bg-gray-200 rounded px-4 py-2 w-full mb-5 placeholder:text-xs placeholder:font-semibold"
            type="password"
            required
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Vehicle Info */}
          <h3 className="text-sm font-semibold mt-5 mb-3">
            Vehicle Information
          </h3>
          <div className="flex gap-2 mb-3">
            <input
              className="bg-gray-200 rounded px-4 py-2 w-1/2 placeholder:text-xs placeholder:font-semibold"
              type="text"
              required
              placeholder="Vehicle Color"
              value={vehicleColor}
              onChange={(e) => setVehicleColor(e.target.value)}
            />
            <input
              className="bg-gray-200 rounded px-4 py-2 w-1/2 placeholder:text-xs placeholder:font-semibold"
              type="text"
              required
              placeholder="Vehicle Plate"
              value={vehiclePlate}
              onChange={(e) => setVehiclePlate(e.target.value)}
            />
          </div>

          <div className="flex gap-2 mb-5">
            <input
              className="bg-gray-200 rounded px-4 py-2 w-1/2 placeholder:text-xs placeholder:font-semibold"
              type="number"
              required
              placeholder="Capacity"
              value={vehicleCapacity}
              onChange={(e) => setVehicleCapacity(e.target.value)}
            />
            <select
              className="bg-gray-200 rounded px-4 py-2 w-1/2 placeholder:text-xs placeholder:font-semibold"
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
            >
              <option value="auto">Auto</option>
              <option value="car">Car</option>
              <option value="motorcycle">Bike</option>
            </select>
          </div>

          <button
            className="bg-gray-900 text-white font-semibold rounded px-4 py-2 w-full mb-3"
            type="submit"
          >
            Create Account
          </button>

          <p className="text-center mb-4">
            Already have an account?{" "}
            <Link to="/captain-login" className="text-blue-500">
              Login
            </Link>
          </p>
        </form>
      </div>

      <div>
        <p className="font-semibold text-xs mb-5 text-center">
          You can drive and make as much as you want. And, the more you drive,
          the more you could make. Plus, your fares get automatically deposited
          weekly.
        </p>
      </div>
    </div>
  );
};

export default CaptainSignup;
