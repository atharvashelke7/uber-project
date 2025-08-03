import React from "react";

const VehiclePanel = ({
  setVehiclePanel,
  setConfirmRidePanel,
  fare,
  selectVehicle,
  createRide,
}) => {
  return (
    <div>
      <button
        onClick={() => setVehiclePanel(false)}
        className="mx-auto mb-2 flex items-center justify-center w-10 h-10 text-2xl text-gray-500 hover:text-black transition-colors"
      >
        <i className="ri-arrow-down-wide-line"></i>
      </button>

      <h3 className="text-2xl font-semibold mb-3">Choose a Vehicle</h3>

      {/* UberGo (Car) */}
      <div
        onClick={() => {
          setConfirmRidePanel(true);
          setVehiclePanel(false);
          selectVehicle("car");
        }}
        className="flex items-center gap-4 bg-gray-100 p-4 m-3 rounded-xl shadow-md"
      >
        <img
          className="h-16 w-24 object-cover rounded-lg"
          src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1548646935/assets/64/93c255-87c8-4e2e-9429-cf709bf1b838/original/3.png"
          alt="UberGo"
        />
        <div className="flex-1">
          <h4 className="font-semibold text-gray-800 text-lg flex items-center gap-2">
            UberGo
            <span className="text-gray-500 text-sm flex items-center gap-1">
              <i className="ri-user-3-fill"></i>4
            </span>
          </h4>
          <h5 className="text-sm text-gray-500">2 mins away</h5>
          <p className="text-sm text-gray-600">Affordable, compact rides</p>
        </div>
        <h2 className="text-xl font-semibold text-gray-800 whitespace-nowrap">
          ₹{fare?.car}
        </h2>
      </div>

      {/* Moto */}
      <div
        onClick={() => {
          setConfirmRidePanel(true);
          setVehiclePanel(false);
          selectVehicle("motorcycle");
        }}
        className="flex items-center gap-4 bg-gray-100 p-4 m-3 rounded-xl shadow-md"
      >
        <img
          className="h-16 w-24 object-cover rounded-lg"
          src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_538,w_956/v1698944322/assets/92/00189a-71c0-4f6d-a9de-1b6a85239079/original/UberMoto-India-Orange.png"
          alt="Moto"
        />
        <div className="flex-1">
          <h4 className="font-semibold text-gray-800 text-lg flex items-center gap-2">
            Moto
            <span className="text-gray-500 text-sm flex items-center gap-1">
              <i className="ri-user-3-fill"></i>1
            </span>
          </h4>
          <h5 className="text-sm text-gray-500">3 mins away</h5>
          <p className="text-sm text-gray-600">Affordable, motorcycle rides</p>
        </div>
        <h2 className="text-xl font-semibold text-gray-800 whitespace-nowrap">
          ₹{fare?.motorcycle}
        </h2>
      </div>

      {/* Auto */}
      <div
        onClick={() => {
          setConfirmRidePanel(true);
          setVehiclePanel(false);
          selectVehicle("auto");
        }}
        className="flex items-center gap-4 bg-gray-100 p-4 m-3 rounded-xl shadow-md"
      >
        <img
          className="h-16 w-24 object-cover rounded-lg"
          src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,h_368,w_552/v1648431773/assets/1d/db8c56-0204-4ce4-81ce-56a11a07fe98/original/Uber_Auto_558x372_pixels_Desktop.png"
          alt="Auto"
        />
        <div className="flex-1">
          <h4 className="font-semibold text-gray-800 text-lg flex items-center gap-2">
            Auto
            <span className="text-gray-500 text-sm flex items-center gap-1">
              <i className="ri-user-3-fill"></i>3
            </span>
          </h4>
          <h5 className="text-sm text-gray-500">3 mins away</h5>
          <p className="text-sm text-gray-600">Affordable, auto rides</p>
        </div>
        <h2 className="text-xl font-semibold text-gray-800 whitespace-nowrap">
          ₹{fare?.auto}
        </h2>
      </div>
    </div>
  );
};

export default VehiclePanel;
