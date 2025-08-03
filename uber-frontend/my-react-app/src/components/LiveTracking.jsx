import React, { useEffect, useState } from "react";
import { LoadScript, GoogleMap, Marker } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "100vh", // Mobile-friendly height
};

const mapOptions = {
  zoomControl: true,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: false,
};

const LiveTracking = () => {
  const [userPosition, setUserPosition] = useState(null);

  useEffect(() => {
    let intervalId;

    const getLocation = () => {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            setUserPosition({
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            });
          },
          (error) => {
            console.error("Error getting location:", error);
          },
          {
            enableHighAccuracy: true,
            maximumAge: 0,
            timeout: 10000,
          }
        );
      } else {
        alert("Geolocation is not supported by your browser.");
      }
    };

    getLocation();
    intervalId = setInterval(getLocation, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="w-full h-full">
      <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API}>
        {userPosition ? (
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={userPosition}
            zoom={15}
            options={mapOptions}
          >
            <Marker position={userPosition} />
          </GoogleMap>
        ) : (
          <p className="text-center p-4">Fetching your location...</p>
        )}
      </LoadScript>
    </div>
  );
};

export default LiveTracking;
