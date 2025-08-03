import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import LiveTracking from "../../components/LiveTracking";

const Riding = () => {
  const { ride } = useLocation().state;
  const navigate = useNavigate();
  const socket = io("http://localhost:8000");

  useEffect(() => {
    socket.on("ride-ended", () => {
      navigate("/home");
    });
  }, [socket]);

  return (
    <div className="h-screen flex flex-col">
      <Link
        to="/home"
        className="fixed  right-2 top-2 cursor-pointer size-10 bg-white flex items-center justify-center rounded-full"
      >
        <i className="ri-home-5-line text-xl font-medium"></i>
      </Link>
      {/* Map Section */}
      <div className="h-1/2">
        <LiveTracking />
      </div>

      {/* Ride Info Section */}
      <div className="h-1/2 bg-white px-4 py-6 overflow-y-auto">
        {/* Driver Info */}
        <div className="flex items-center gap-4 mb-6">
          <img
            src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1548646935/assets/64/93c255-87c8-4e2e-9429-cf709bf1b838/original/3.png"
            alt="Driver"
            className="w-20 h-20 rounded-lg object-cover shadow"
          />
          <div className="text-right flex-1">
            <h2 className="text-lg font-semibold text-gray-800">
              {ride?.captain?.firstName + " " + ride?.captain?.lastName}
            </h2>
            <h4 className="text-base font-medium text-gray-600">
              {ride?.captain?.vehicleNumber}
            </h4>
            <p className="text-sm text-gray-500">
              {ride?.captain?.vehicleType}
            </p>
          </div>
        </div>

        {/* Ride Details Card */}
        <div className="flex flex-col gap-5 bg-gray-100 p-5 rounded-xl shadow border border-gray-200">
          {/* Pickup */}
          <div className="flex items-start gap-4">
            <i className="ri-map-pin-user-fill text-2xl text-green-600" />
            <div>
              <h3 className="text-base font-semibold text-gray-800">
                {ride?.captain?.vehicleNumber}
              </h3>
              <p className="text-sm text-gray-600">{ride?.pickup}</p>
            </div>
          </div>

          {/* Drop */}
          <div className="flex items-start gap-4">
            <i className="ri-map-pin-line text-2xl text-red-500" />
            <div>
              <h3 className="text-base font-semibold text-gray-800">24B</h3>
              <p className="text-sm text-gray-600">{ride?.destination}</p>
            </div>
          </div>

          {/* Fare */}
          <div className="flex items-start gap-4">
            <i className="ri-money-rupee-circle-fill text-2xl text-yellow-600" />
            <div>
              <h3 className="text-base font-semibold text-gray-800">
                ₹{ride?.fare}
              </h3>
              <p className="text-sm text-gray-600">Cash Payment</p>
            </div>
          </div>
        </div>

        {/* Payment Button */}
        <button className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition">
          Make a Payment
        </button>
      </div>
    </div>
  );
};

export default Riding;
