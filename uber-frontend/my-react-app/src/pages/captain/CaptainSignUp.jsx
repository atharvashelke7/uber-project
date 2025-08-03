import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { setSignupState } from "../../redux/captain/captainSlice";
import axios from "axios";
import toast from "react-hot-toast";

const CaptainSignUp = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [vehicleColor, setVehicleColor] = useState("");
  const [vehiclePlate, setVehiclePlate] = useState("");
  const [vehicleCapacity, setVehicleCapacity] = useState("");
  const [vehicleType, setVehicleType] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const signupPayload = {
      firstName,
      lastName,
      email,
      password,
      vehicle: {
        color: vehicleColor,
        plate: vehiclePlate,
        capacity: vehicleCapacity,
        vehicleType: vehicleType,
      },
    };

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/captain/register`,
        signupPayload
      );

      if (response.status === 201) {
        dispatch(setSignupState(response.data));
        toast.success("Captain register successfully");
        navigate("/captain-home");
      }
    } catch (error) {
      toast.error(
        "Registeration failed:",
        error.response?.data || error.message
      );
    }
    console.log(signupPayload);

    // Reset fields
    setFirstName("");
    setLastName("");
    setEmail("");
    setPassword("");
    setVehicleColor("");
    setVehiclePlate("");
    setVehicleCapacity("");
    setVehicleType("");
  };

  return (
    <div className="min-h-screen flex flex-col items-start justify-center bg-white p-7">
      <img
        className="w-24 mb-10"
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Uber_logo_2018.svg/800px-Uber_logo_2018.svg.png"
        alt="Uber Logo"
      />

      <form className="w-full max-w-sm" onSubmit={handleSubmit}>
        {/* First & Last Name on the same line */}
        <div className="flex gap-4 mb-4">
          <div className="w-1/2">
            <label className="block mb-2 text-sm font-medium text-gray-800">
              First Name
            </label>
            <input
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="John"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg"
            />
          </div>
          <div className="w-1/2">
            <label className="block mb-2 text-sm font-medium text-gray-800">
              Last Name
            </label>
            <input
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Doe"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg"
            />
          </div>
        </div>

        {/* Email */}
        <label className="block mb-2 text-sm font-medium text-gray-800">
          What's your email
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email@example.com"
          className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg"
        />

        {/* Password */}
        <label className="block mb-2 text-sm font-medium text-gray-800">
          Enter password
        </label>
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
          className="w-full mb-6 px-4 py-3 border border-gray-300 rounded-lg"
        />

        {/* Vehicle Color */}
        <label className="block mb-2 text-sm font-medium text-gray-800">
          Vehicle Color
        </label>
        <input
          type="text"
          required
          value={vehicleColor}
          onChange={(e) => setVehicleColor(e.target.value)}
          placeholder="e.g., White"
          className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg"
        />

        {/* Vehicle Plate */}
        <label className="block mb-2 text-sm font-medium text-gray-800">
          Vehicle Plate Number
        </label>
        <input
          type="text"
          required
          value={vehiclePlate}
          onChange={(e) => setVehiclePlate(e.target.value)}
          placeholder="e.g., ABC-1234"
          className="w-full mb-4 px-4 py-3 border border-gray-300 rounded-lg"
        />

        {/* Vehicle Capacity */}
        {/* Vehicle Capacity & Vehicle Type on same line */}
        <div className="flex gap-4 mb-6">
          <div className="w-1/2">
            <label className="block mb-2 text-sm font-medium text-gray-800">
              Vehicle Capacity
            </label>
            <input
              type="number"
              required
              value={vehicleCapacity}
              onChange={(e) => setVehicleCapacity(e.target.value)}
              placeholder="e.g., 4"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg"
            />
          </div>
          <div className="w-1/2">
            <label className="block mb-2 text-sm font-medium text-gray-800">
              Vehicle Type
            </label>
            <select
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-black"
            >
              <option value="">Select</option>
              <option value="car">Car</option>
              <option value="auto">Auto</option>
              <option value="motorcycle">Motorcycle</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-900 transition duration-300"
        >
          Sign Up
        </button>

        <div className="mt-4 text-center flex gap-2 items-center justify-center">
          <p className="text-sm">Already have an account?</p>
          <Link
            to="/captain-login"
            className="text-sm text-black font-medium hover:underline"
          >
            Login here
          </Link>
        </div>
      </form>
    </div>
  );
};

export default CaptainSignUp;
