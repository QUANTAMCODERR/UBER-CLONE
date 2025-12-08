import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { UserDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";


const UserLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userData, setUserData] = useState({});


  const{ user, setUser} = useContext(UserDataContext);
  const navigate = useNavigate();

const submitHandler = async (e) => {
  e.preventDefault();

  const userData = {
    email: email, 
    password: password
  }

  const response = await axios.post(
    `${import.meta.env.VITE_BASE_URL}/users/login`,
    userData
  );

  if (response.status === 200) {
    const data = response.data;
    setUser(data.user);
    localStorage.setItem('token', data.token);
    navigate("/home");
  }

  setEmail("");
  setPassword("");
};


  return (
    <div className="px-5 h-screen flex flex-col justify-between">
      <div>
        <img
          className="w-24"
          src="https://download.logo.wine/logo/Uber/Uber-Logo.wine.png"
          alt=""
        />

        <form onSubmit={submitHandler}>
          <h3 className="text-lg font-semibold mt-10 mb-2">
            What's your email?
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
            New Here?{" "}
            <Link to="/signup" className="text-blue-500">
              Create New Account
            </Link>
          </p>
        </form>
      </div>

      <div>
        <Link to="/captain-login"
          className=" flex items-center justify-center bg-green-500 text-white font-semibold rounded px-4 py-2 w-full mb-5"
        >
          Sign in as Captain
        </Link>
      </div>
    </div>
  );
};

export default UserLogin;
