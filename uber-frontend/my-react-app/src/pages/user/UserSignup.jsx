import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { setSignupState } from "../../redux/user/userSlice";
import axios from "axios";
import toast from "react-hot-toast";

const UserSignup = () => {
  const [firstName, setfirstName] = useState("");
  const [lastName, setlastName] = useState("");
  const [emailId, setemailId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newUser = {
      firstName,
      lastName,
      emailId,
      password,
    };

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/auth/signup`,
        newUser
      );

      if (response.status === 201) {
        dispatch(setSignupState(response.data));
        navigate("/home");
      }
    } catch (error) {
      toast.error("Signup failed:", error.response?.data || error.message);
    }

    setfirstName("");
    setlastName("");
    setemailId("");
    setPassword("");
  };

  return (
    <div>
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
            htmlFor="firstName"
            className="block mb-2 text-sm font-medium text-gray-800"
          >
            What's your First Name
          </label>
          <input
            id="firstName"
            type="test"
            required
            value={firstName}
            onChange={(e) => setfirstName(e.target.value)}
            placeholder="John"
            className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />
          <label
            htmlFor="lastName"
            className="block mb-2 text-sm font-medium text-gray-800"
          >
            What's your Last Name
          </label>
          <input
            id="lastName"
            type="text"
            required
            value={lastName}
            onChange={(e) => setlastName(e.target.value)}
            placeholder="Doe"
            className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />
          <label
            htmlFor="emailId"
            className="block mb-2 text-sm font-medium text-gray-800"
          >
            What's your emailId
          </label>
          <input
            id="emailId"
            type="emailId"
            required
            value={emailId}
            onChange={(e) => setemailId(e.target.value)}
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
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="password"
            className="w-full mb-6 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-900 transition duration-300"
          >
            sign up
          </button>

          <div className="mt-4 text-center flex gap-2 items-center justify-center">
            <p className="text-sm">Already have an account?</p>
            <Link
              to="/user-login"
              className="text-sm text-black font-medium hover:underline"
            >
              Login here
            </Link>
          </div>
        </form>

        {/* Divider */}
        <div className="w-full max-w-sm my-6 border-gray-300" />
      </div>
    </div>
  );
};

export default UserSignup;
