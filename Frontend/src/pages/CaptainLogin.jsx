import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const CaptainLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captainData, setCaptainData] = useState({});

const submitHandler = (e) => {
  e.preventDefault();

  const data = {
    email,
    password,
  };

  console.log("Submitted Captain Data:", data); // 👈 Direct console log

  setCaptainData(data);

  setEmail("");
  setPassword("");
};


  return (
    <div className="px-5 h-screen flex flex-col justify-between">
      <div>
        <img
          className="w-24"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBwKKtljUlhsADs-8uWgaQ5i0_D_3kh594nnvkG5FCJsY4gERJYXPk9JT8u30R4kdV4Kg&usqp=CAU"
          alt=""
        />

        <form onSubmit={submitHandler}>
          <h3 className="text-lg font-semibold mt-10 mb-2">
            What's Our Captain's email?
          </h3>

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-gray-200 rounded px-4 py-2 w-full mb-5"
            type="email"
            required
            placeholder="email@example.com"
          />

          <h3 className="text-lg font-semibold mb-2">Enter Your Password</h3>

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-gray-200 rounded px-4 py-2 w-full mb-5"
            type="password"
            required
            placeholder="Enter password"
          />

          <button
            className="bg-gray-900 text-white font-semibold rounded px-4 py-2 w-full mb-3"
            type="submit"
          >
            Login
          </button>

          <p className="text-center">
             Join a Fleet?{" "}
            <Link to="/captain-signup" className="text-blue-500">
              Register as a Captain
            </Link>
          </p>
        </form>
      </div>

      <div>
        <Link to="/login"
          className=" flex items-center justify-center bg-red-500 text-white font-semibold rounded px-4 py-2 w-full mb-5"
        >
          Sign in as User
        </Link>
      </div>
    </div>
  );
};

export default CaptainLogin;
