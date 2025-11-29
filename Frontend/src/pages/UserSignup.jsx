import React, { useState } from "react";
import { Link } from "react-router-dom";

const UserSignup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userData, setUserData] = useState({});

  const submitHandler = (e) => {
    e.preventDefault();

    const data = {
      fullName: {
        firstName,
        lastName,
      },
      email,
      password,
    };

    setUserData(data);
    console.log(data);

    setEmail("");
    setPassword("");
    setFirstName("");
    setLastName("");
  };

  return (
    <div className="px-5 h-screen flex flex-col justify-between">
      <div>
        <img
          className="w-24"
          src="https://download.logo.wine/logo/Uber/Uber-Logo.wine.png"
          alt="Uber Logo"
        />

        <form onSubmit={submitHandler}>
          <h3 className="text-sm font-semibold mt-5 mb-3">What's your Name?</h3>

          <div className="flex gap-2">
            <input
              className="bg-gray-200 rounded px-4 py-2 w-1/2 placeholder:text-xs placeholder:font-semibold"
              type="text"
              required
              placeholder="Enter FirstName"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />

            <input
              className="bg-gray-200 rounded px-4 py-2 w-1/2 placeholder:text-xs placeholder:font-semibold"
              type="text"
              required
              placeholder="Enter LastName"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          <h3 className="text-sm font-semibold mt-5 mb-2">What's your email?</h3>
          <input
            className="bg-gray-200 rounded px-4 py-2 w-full mb-5 placeholder:text-xs placeholder:font-semibold"
            type="email"
            required
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <h3 className="text-sm font-semibold mb-2">Create Your Password</h3>
          <input
            className="bg-gray-200 rounded px-4 py-2 w-full mb-5 placeholder:text-xs placeholder:font-semibold"
            type="password"
            required
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="bg-gray-900 text-white font-semibold rounded px-4 py-2 w-full mb-3"
            type="submit"
          >
            SignUp
          </button>

          <p className="text-center mb-4">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-500">
              Login
            </Link>
          </p>
        </form>
      </div>

      <div>
        <p className="text-xs mb-5 text-center">
          By continuing, you agree to emails, including by autodialer, WhatsApp, or texts from Uber and its affiliates.
        </p>
      </div>
    </div>
  );
};

export default UserSignup;
