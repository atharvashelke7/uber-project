import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const ConfirmRidePopup = (props) => {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/rides/start-ride`,
        {
          params: {
            rideId: props.ride?._id,
            otp: otp,
          },
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.status === 200) {
        props.setConfirmRidePopUpPanel(false);
        props.setRidePopUpPanel(false);
        navigate("/captain-riding", {
          state: {
            ride: props.ride,
          },
        });
      }
    } catch (error) {
      console.error("Error confirming ride:", error);
      alert("Failed to confirm ride. Please check the OTP and try again.");
    }
  };
  return (
    <div className="p-3 max-w-md mx-auto">
      {/* Title */}
      <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Confirm this ride to start
      </h3>

      {/* Captain Info */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="Captain"
            className="w-16 h-16 rounded-full object-cover shadow-md"
          />
          <div>
            <h4 className="text-lg font-semibold text-gray-800">
              {props.ride?.user?.firstName + " " + props.ride?.user?.lastName}
            </h4>
            <p className="text-sm text-gray-500">Uber Partner</p>
          </div>
        </div>
        <div className="text-right">
          <h4 className="text-xl font-bold text-green-600">2.2 km</h4>
          <p className="text-sm text-gray-500">Distance</p>
        </div>
      </div>

      {/* Ride Details */}
      <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-5">
        {/* Pickup */}
        <div className="flex items-start gap-4">
          <i className="ri-map-pin-user-fill text-2xl text-green-600" />
          <div>
            <h3 className="text-base font-semibold text-gray-800">562/11A</h3>
            <p className="text-sm text-gray-600">{props.ride?.pickup}</p>
          </div>
        </div>

        {/* Drop */}
        <div className="flex items-start gap-4">
          <i className="ri-map-pin-line text-2xl text-red-500" />
          <div>
            <h3 className="text-base font-semibold text-gray-800">24B</h3>
            <p className="text-sm text-gray-600">{props.ride?.destination}</p>
          </div>
        </div>

        {/* Fare */}
        <div className="flex items-start gap-4">
          <i className="ri-money-rupee-circle-fill text-2xl text-yellow-600" />
          <div>
            <h3 className="text-base font-semibold text-gray-800">
              ₹{props.ride?.fare}
            </h3>
            <p className="text-sm text-gray-600">Cash Payment</p>
          </div>
        </div>
      </div>

      {/* Action Form */}
      <form onSubmit={submitHandler} className="mt-6 space-y-4">
        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter OTP"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button
          type="submit"
          className="w-full flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-lg transition-all shadow"
        >
          Confirm Ride
        </button>
        <button
          type="button"
          onClick={() => {
            props.setConfirmRidePopUpPanel(false);
            props.setRidePopUpPanel(false);
          }}
          className="w-full bg-red-500 hover:bg-red-700 text-white font-medium py-2 rounded-lg transition-all"
        >
          Cancel Ride
        </button>
      </form>
    </div>
  );
};

export default ConfirmRidePopup;
