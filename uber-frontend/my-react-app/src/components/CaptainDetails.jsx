import React from "react";
import { useSelector } from "react-redux";

const CaptainDetails = () => {
  // Safely access the captain data
  const captainData = useSelector((state) => state.captain.captain);
  console.log(captainData);

  // If captain data isn't loaded yet
  if (!captainData) {
    return (
      <div className="p-4 text-center text-gray-500">
        Loading captain details...
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <img
            src={
              captainData.profileImage ||
              "https://cdn-icons-png.flaticon.com/512/149/149071.png"
            }
            alt="Captain Profile"
            className="w-16 h-16 rounded-full object-cover shadow-md"
          />
          <div>
            <h4 className="text-lg font-semibold text-gray-800 capitalize">
              {captainData.captain.firstName +
                " " +
                captainData.captain.lastName}
            </h4>
            <p className="text-sm text-gray-500">Uber Partner</p>
          </div>
        </div>
        <div className="text-right">
          <h4 className="text-xl font-bold text-green-600">$295.20</h4>
          <p className="text-sm text-gray-500">Earned Today</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 text-center bg-slate-100 rounded-lg p-4 mt-10">
        <div>
          <i className="ri-time-line text-2xl text-gray-600" />
          <h5 className="text-lg font-semibold text-gray-800 mt-1">10.02</h5>
          <p className="text-sm text-gray-500">Hours Online</p>
        </div>

        <div>
          <i className="ri-speed-up-fill text-2xl text-gray-600" />
          <h5 className="text-lg font-semibold text-gray-800 mt-1">30</h5>
          <p className="text-sm text-gray-500">Distance Covered</p>
        </div>

        <div>
          <i className="ri-contacts-book-3-line text-2xl text-gray-600" />
          <h5 className="text-lg font-semibold text-gray-800 mt-1">12</h5>
          <p className="text-sm text-gray-500">Trips Completed</p>
        </div>
      </div>
    </div>
  );
};

export default CaptainDetails;
