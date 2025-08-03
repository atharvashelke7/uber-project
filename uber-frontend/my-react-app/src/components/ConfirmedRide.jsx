import React, { useState } from "react";
import { useDispatch } from "react-redux";

const ConfirmedRide = (props) => {
  const [loading, setLoading] = useState(false);

  return (
    <div className="p-4 flex justify-center">
      <div className="w-full sm:max-w-md md:max-w-lg">
        {/* Close Button */}
        <button
          onClick={() => props.setConfirmRidePanel(false)}
          className="mx-auto mb-6 flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition"
        >
          <i className="ri-arrow-down-wide-line text-2xl text-gray-600 hover:text-black" />
        </button>

        {/* Title */}
        <h3 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Confirm your ride
        </h3>

        {/* Ride Card */}
        <div className="flex flex-col gap-5 bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
          {/* Car Image */}
          <img
            className="h-32 w-full object-cover rounded-lg"
            src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1548646935/assets/64/93c255-87c8-4e2e-9429-cf709bf1b838/original/3.png"
            alt="Car waiting for pickup"
          />

          {/* Pickup Location */}
          <div className="flex items-start gap-4">
            <i className="ri-map-pin-user-fill text-2xl text-green-600" />
            <div>
              <h3 className="text-base font-semibold text-gray-800">562/11A</h3>
              <p className="text-sm text-gray-600">{props.pickup}</p>
            </div>
          </div>

          {/* Drop Location */}
          <div className="flex items-start gap-4">
            <i className="ri-map-pin-line text-2xl text-red-500" />
            <div>
              <h3 className="text-base font-semibold text-gray-800">24B</h3>
              <p className="text-sm text-gray-600">{props.destination}</p>
            </div>
          </div>

          {/* Fare Details */}
          <div className="flex items-start gap-4">
            <i className="ri-money-rupee-circle-fill text-2xl text-yellow-600" />
            <div>
              <h3 className="text-base font-semibold text-gray-800">
                {props.fare[props.vehicleType]}
              </h3>
              <p className="text-sm text-gray-600">Cash Payment</p>
            </div>
          </div>

          {/* Confirm Ride Button */}
          <button
            onClick={async () => {
              setLoading(true);
              props.setLookingForDriver(true);
              props.setConfirmRidePanel(false);
              await props.createRide();
              setLoading(false);
            }}
            className="w-full mt-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition-all"
          >
            Confirm Ride
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmedRide;
