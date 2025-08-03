import axios from "axios";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { setLoginState } from "../../redux/user/userSlice";
import toast from "react-hot-toast";

const UserLogin = () => {
  const [emailId, setemailId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const loginUser = {
      emailId,
      password,
    };

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/auth/login`,
        loginUser
      );

      if (response.status === 200) {
        dispatch(setLoginState(response.data));
        localStorage.setItem("token", response.data.token);
        toast.success("Login successfull!");
        navigate("/home");
      }
    } catch (error) {
      toast.error("Login failed:", error.response?.data || error.message);
    }

    setemailId("");
    setPassword("");
  };

  return (
    <div className="min-h-screen flex flex-col items-start justify-center  bg-white p-7">
      {/* Uber Logo */}
      <img
        className="w-24 mb-10"
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Uber_logo_2018.svg/800px-Uber_logo_2018.svg.png"
        alt="Uber Logo"
      />

      {/* Login Form */}
      <form className="w-full max-w-sm " onSubmit={handleSubmit}>
        <label
          htmlFor="emailId"
          className="block mb-2 text-sm font-medium text-gray-800"
        >
          What's your emailId
        </label>
        <input
          id="emailId"
          type="emailId"
          value={emailId}
          onChange={(e) => {
            setemailId(e.target.value);
          }}
          required
          placeholder="emailId@example.com"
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
          onChange={(e) => {
            setPassword(e.target.value);
          }}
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
          <p className="text-sm">New here?</p>
          <Link
            to="/user-signup"
            className="text-sm text-black font-medium hover:underline"
          >
            Create a new account
          </Link>
        </div>
      </form>

      {/* Divider */}
      <div className="w-full max-w-sm my-6 border-t border-gray-300" />

      {/* Captain Login */}
      <Link
        to="/captain-login"
        type="button"
        className="w-full flex items-center justify-center max-w-sm bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-900 transition duration-300"
      >
        Sign in as Captain
      </Link>
    </div>
  );
};

export default UserLogin;
