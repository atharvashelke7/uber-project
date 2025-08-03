import React from "react";

const WaitingForDriver = (props) => {
  return (
    <div className="p-4 max-w-xl mx-auto">
      {/* Close Button */}
      <button
        onClick={() => props.setWaitinForDriver(false)}
        className="mb-6 flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition"
      >
        <i className="ri-arrow-down-wide-line text-2xl text-gray-600 hover:text-black" />
      </button>

      {/* Driver Info */}
      <div className="flex items-center gap-4 mb-6">
        <img
          src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1548646935/assets/64/93c255-87c8-4e2e-9429-cf709bf1b838/original/3.png"
          alt="driver"
          className="w-24 h-24 rounded-lg object-cover shadow-md"
        />
        <div className="text-right flex-1">
          <h2 className="text-lg font-semibold text-gray-800">
            {props.ride?.captain?.firstName} {props.ride?.captain?.lastName}
          </h2>
          <h4 className="text-base font-medium text-gray-700">
            {props.ride?.captain?.vehicle?.plate}
          </h4>
          <p className="text-sm text-gray-600">Maruti</p>
          <h1>{props.ride?.otp}</h1>
        </div>
      </div>

      {/* Ride Details Card */}
      <div className="flex flex-col gap-5 bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
        {/* Pickup */}
        <div className="flex items-start gap-4">
          <i className="ri-map-pin-user-fill text-2xl text-green-600" />
          <div>
            <h3 className="text-base font-semibold text-gray-800">Pickup</h3>
            <p className="text-sm text-gray-600">{props.ride?.pickup}</p>
          </div>
        </div>

        {/* Drop */}
        <div className="flex items-start gap-4">
          <i className="ri-map-pin-line text-2xl text-red-500" />
          <div>
            <h3 className="text-base font-semibold text-gray-800">Drop</h3>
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
    </div>
  );
};

export default WaitingForDriver;
