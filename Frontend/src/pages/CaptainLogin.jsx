import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CaptainDataContext } from "../context/CaptainContext";

const CaptainLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const {captain, setCaptain} = React.useContext(CaptainDataContext);
  const navigate = useNavigate(); 


const submitHandler = async (e) => {
  e.preventDefault();

  const captain = {
    email:email,
    password: password,
  };

  const response = await axios.post(
    `${import.meta.env.VITE_BASE_URL}/captain/login`,
    captain
  );

  if (response.status === 200) {
    const data = response.data;
    setCaptain(data.captain);
    localStorage.setItem('token', data.token);
    navigate("/captain-home");
  }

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
