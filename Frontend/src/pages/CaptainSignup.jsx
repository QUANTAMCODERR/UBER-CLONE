import React, { useState } from "react";
import { Link } from "react-router-dom";

const CaptainSignup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userData, setUserData] = useState({});

  const submitHandler = (e) => {
    e.preventDefault();

    const data = {
      fullName: {
        firstName: firstName,
        lastName: lastName,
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
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBwKKtljUlhsADs-8uWgaQ5i0_D_3kh594nnvkG5FCJsY4gERJYXPk9JT8u30R4kdV4Kg&usqp=CAU"
          alt="Uber Logo"
        />

        <form onSubmit={submitHandler}>
          <h3 className="text-sm font-semibold mt-5 mb-3">What's our Captain's Name?</h3>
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

          <h3 className="text-sm font-semibold mt-5 mb-2">What's our Captain's email?</h3>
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
