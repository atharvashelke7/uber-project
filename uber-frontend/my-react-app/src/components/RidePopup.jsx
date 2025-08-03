import React from "react";

const RidePopup = (props) => {
  console.log(props.ride);
  return (
    <div>
      {/* Close Button */}
      <button
        onClick={() => props.setRidePopUpPanel(false)}
        aria-label="Close Ride Popup"
        className="mx-auto mb-6 flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition"
      >
        <i className="ri-arrow-down-wide-line text-2xl text-gray-600 hover:text-black" />
      </button>

      {/* Title */}
      <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">
        New Ride Available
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
              {props.ride?.user.firstName + " " + props.ride?.user.lastName}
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
      <div className="flex flex-col gap-5 bg-gray-50 p-5 rounded-xl border border-gray-200">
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

      {/* Action Buttons */}
      <div className="mt-6 space-y-3">
        <button
          onClick={() => {
            props.setConfirmRidePopUpPanel(true);
            props.confirmRide();
          }}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 rounded-lg transition-all shadow"
        >
          Accept Ride
        </button>
        <button
          onClick={() => props.setRidePopUpPanel(false)}
          className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 rounded-lg transition-all"
        >
          Ignore Ride
        </button>
      </div>
    </div>
  );
};

export default RidePopup;
