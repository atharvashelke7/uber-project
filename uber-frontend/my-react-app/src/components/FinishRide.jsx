import axios from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";

const FinishRide = (props) => {
  const navigate = useNavigate();
  const endRideHandler = async () => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/rides/end-ride`,
        {
          rideId: props.ride?._id,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.status === 200) {
        navigate("/captain-home");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      {/* Close Button */}
      <button
        onClick={() => {
          props.setFinishRidePanel(false);
        }}
        aria-label="Close Ride Popup"
        className="mb-4 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition duration-200"
      >
        <i className="ri-arrow-down-wide-line text-2xl text-gray-600 hover:text-black" />
      </button>

      {/* Card */}
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-lg">
        {/* Header */}
        <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Finish this ride to end
        </h3>

        {/* Captain Info */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <img
              src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
              alt="Captain"
              className="w-14 h-14 rounded-full object-cover border border-gray-200"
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
        <div className="bg-gray-50 p-5 rounded-lg border border-gray-200 space-y-5">
          {/* Pickup */}
          <div className="flex items-start gap-3">
            <i className="ri-map-pin-user-fill text-xl text-green-600 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-800">562/11A</h3>
              <p className="text-sm text-gray-600">{props.ride?.pickup}</p>
            </div>
          </div>

          {/* Drop */}
          <div className="flex items-start gap-3">
            <i className="ri-map-pin-line text-xl text-red-500 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-800">24B</h3>
              <p className="text-sm text-gray-600">{props.ride?.destination}</p>
            </div>
          </div>

          {/* Fare */}
          <div className="flex items-start gap-3">
            <i className="ri-money-rupee-circle-fill text-xl text-yellow-600 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-800">
                ₹{props.ride?.fare}
              </h3>
              <p className="text-sm text-gray-600">Cash Payment</p>
            </div>
          </div>
        </div>

        {/* Finish Ride Button */}
        <button
          onClick={endRideHandler}
          className="mt-6 block w-full text-center bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 rounded-lg transition-all duration-200"
        >
          Finish Ride
        </button>
      </div>

      {/* Note */}
      <p className="text-sm text-red-500 mt-4 text-center max-w-xs">
        Click on <span className="font-semibold">Finish Ride</span> button only
        after confirming the payment has been made.
      </p>
    </div>
  );
};

export default FinishRide;
