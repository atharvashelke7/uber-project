import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { setLoginState } from "../../redux/captain/captainSlice";

const CaptainLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const loginPayload = {
      email,
      password,
    };

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/captain/login`,
        loginPayload
      );

      if (response.status === 200) {
        dispatch(setLoginState(response.data));
        localStorage.setItem("token", response.data.token);
        toast.success("Captain Login successfull!");
        navigate("/captain-home");
      }
    } catch (error) {
      toast.error("Login failed:", error.response?.data || error.message);
    }

    console.log(loginPayload); // Replace with API call

    setEmail("");
    setPassword("");
  };

  return (
    <div className="min-h-screen flex flex-col items-start justify-center bg-white p-7">
      {/* Uber Logo */}
      <img
        className="w-24 mb-10"
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Uber_logo_2018.svg/800px-Uber_logo_2018.svg.png"
        alt="Uber Logo"
      />

      {/* Login Form */}
      <form className="w-full max-w-sm" onSubmit={handleSubmit}>
        <label
          htmlFor="email"
          className="block mb-2 text-sm font-medium text-gray-800"
        >
          What's your email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="email@example.com"
          className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        />

        <label
          htmlFor="password"
          className="block mb-2 text-sm font-medium text-gray-800"
        >
          Enter password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="password"
          className="w-full mb-6 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        />

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-900 transition duration-300"
        >
          Login
        </button>

        <div className="mt-4 text-center flex gap-2 items-center justify-center">
          <p className="text-sm">Register as a Captain?</p>
          <Link
            to="/captain-signup"
            className="text-sm text-black font-medium hover:underline"
          >
            Create a new account
          </Link>
        </div>
      </form>

      {/* Divider */}
      <div className="w-full max-w-sm my-6 border-t border-gray-300" />

      {/* Link to user login */}
      <Link
        to="/user-login"
        className="w-full flex items-center justify-center max-w-sm bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-900 transition duration-300"
      >
        Sign in as User
      </Link>
    </div>
  );
};

export default CaptainLogin;
