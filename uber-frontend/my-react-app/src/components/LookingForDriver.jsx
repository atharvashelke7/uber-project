import React, { useEffect } from "react";

const LookingForDriver = (props) => {
  return (
    <div>
      <button
        onClick={() => {
          props.setLookingForDriver(false);
        
        }}
        className="mx-auto mb-4 flex items-center justify-center w-10 h-10 text-2xl text-gray-500 hover:text-black transition-colors"
      >
        <i className="ri-arrow-down-wide-line" />
      </button>

      {/* Title */}
      <h3 className="text-2xl font-semibold mb-4 text-center">
        Looking for a Driver
      </h3>

      {/* Ride Card */}
      <div className="flex flex-col gap-4 p-4">
        {/* Car Image */}
        <img
          className="h-32 w-full object-cover rounded-lg"
          src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1548646935/assets/64/93c255-87c8-4e2e-9429-cf709bf1b838/original/3.png"
          alt="car"
        />

        {/* Pickup */}
        <div className="flex items-start gap-3">
          <i className="ri-map-pin-user-fill text-xl text-green-600"></i>
          <div>
            <h3 className="text-base font-semibold">Pickup</h3>
            <p className="text-sm text-gray-600">{props.pickup}</p>
          </div>
        </div>

        {/* Drop */}
        <div className="flex items-start gap-3">
          <i className="ri-map-pin-line text-xl text-red-500"></i>
          <div>
            <h3 className="text-base font-semibold">Drop</h3>
            <p className="text-sm text-gray-600">{props.destination}</p>
          </div>
        </div>

        {/* Fare */}
        <div className="flex items-start gap-3">
          <i className="ri-money-rupee-circle-fill text-xl text-yellow-600"></i>
          <div>
            <h3 className="text-base font-semibold">
              ₹{props.fare[props.vehicleType]}
            </h3>
            <p className="text-sm text-gray-600">Cash Payment</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LookingForDriver;
