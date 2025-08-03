import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import CaptainDetails from "../../components/CaptainDetails";
import RidePopup from "../../components/RidePopup";
import ConfirmRidePopup from "../../components/ConfirmRidePopup";
import LiveTracking from "../../components/LiveTracking";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useSelector } from "react-redux";
import socket from "../../utils/socket";
import axios from "axios";

const CaptinHome = () => {
  const [ridePopUpPanel, setRidePopUpPanel] = useState(false);
  const [confirmRidePopUpPanel, setConfirmRidePopUpPanel] = useState(false);
  const ridePopUpRef = useRef(null);
  const confirmridePopUpRef = useRef(null);
  const [ride, setRide] = useState(null);
  const navigate = useNavigate();

  const captain = useSelector((state) => state.captain.captain);

  useEffect(() => {
    socket.emit("join", { userType: "captain", userId: captain.captain._id });

    const updateLocation = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
          socket.emit("update-location-captain", {
            userId: captain.captain._id,
            location: {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            },
          });
        });
      }
    };

    socket.on("new-ride", (data) => {
      console.log("new-ride", data);
      setRide(data);
      setRidePopUpPanel(true);
    });

    const locationInterval = setInterval(updateLocation, 1000);
    updateLocation();

    return () => {
      clearInterval(locationInterval);
      socket.off("new-ride");
    };
  }, [captain]);

  async function confirmRide() {
    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/rides/confirm-ride`,
      {
        rideId: ride?._id,
        captainId: captain.captain._id,
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    console.log("Confirm ride", response.data.ride);

    setRidePopUpPanel(false);
    setConfirmRidePopUpPanel(true);
  }

  // Logout Handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // GSAP animations for popups
  useGSAP(() => {
    if (ridePopUpPanel) {
      gsap.to(ridePopUpRef.current, {
        y: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    } else {
      gsap.to(ridePopUpRef.current, {
        y: "100%",
        duration: 0.3,
        ease: "power2.in",
      });
    }
  }, [ridePopUpPanel]);

  useGSAP(() => {
    if (confirmRidePopUpPanel) {
      gsap.to(confirmridePopUpRef.current, {
        y: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    } else {
      gsap.to(confirmridePopUpRef.current, {
        y: "100%",
        duration: 0.3,
        ease: "power2.in",
      });
    }
  }, [confirmRidePopUpPanel]);

  return (
    <div className="h-screen relative flex flex-col bg-gray-50">
      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="absolute top-4 left-4 z-50 px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md shadow-md transition-all"
      >
        Logout
      </button>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Map Section */}
        <div className="h-1/2 relative">
          <LiveTracking />
        </div>

        {/* Info Panel */}
        <div className="h-2/5 bg-white p-5 relative overflow-y-auto shadow-inner">
          <CaptainDetails />
        </div>

        {/* RidePopup with animation */}
        <div
          ref={ridePopUpRef}
          className="fixed bottom-0 left-0 w-full max-h-[90vh] overflow-y-auto z-40 p-5 bg-white translate-y-full"
        >
          <RidePopup
            ride={ride}
            setRidePopUpPanel={setRidePopUpPanel}
            setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}
            confirmRide={confirmRide}
          />
        </div>

        {/* Confirm Ride Popup */}
        <div
          ref={confirmridePopUpRef}
          className="fixed bottom-0 left-0 w-full h-screen z-50 p-5 bg-white translate-y-full"
        >
          <ConfirmRidePopup
            setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}
            setRidePopUpPanel={setRidePopUpPanel}
            ride={ride}
          />
        </div>
      </main>
    </div>
  );
};

export default CaptinHome;
