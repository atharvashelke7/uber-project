import React from "react";

const LocationSearchPanel = ({
  setVehiclePanel,
  setPanelOpen,
  setPickup,
  setDestination,
  activeField,
  suggestions,
}) => {
  const handleSuggestionClick = (suggestions) => {
    if (activeField === "pickup") {
      setPickup(suggestions);
    } else if (activeField === "destination") {
      setDestination(suggestions);
    }

    setVehiclePanel(true); // Show vehicle panel
    setPanelOpen(false); // Hide location panel
  };

  return (
    <div className="p-4 max-h-[60vh] overflow-y-auto">
      {suggestions?.length > 0 ? (
        suggestions.map((loc, index) => (
          <div
            key={index}
            onClick={() => handleSuggestionClick(loc.description)}
            className="flex items-start gap-4 my-2 p-4 hover:border-black hover:bg-gray-100 cursor-pointer transition-all duration-200"
          >
            {/* Icon */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-gray-600">
              <i className="ri-map-pin-line text-xl"></i>
            </div>

            {/* Location text */}
            <div className="flex-1">
              <h4 className="text-gray-800 font-medium text-base leading-snug">
                {loc.description}
              </h4>
            </div>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-500 py-6">No suggestions found.</p>
      )}
    </div>
  );
};

export default LocationSearchPanel;
