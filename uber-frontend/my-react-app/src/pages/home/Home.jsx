import React, { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";
import LocationSearchPanel from "../../components/LocationSearchPanel";
import VehiclePanel from "../../components/VehiclePanel";
import ConfirmedRide from "../../components/ConfirmedRide";
import LookingForDriver from "../../components/LookingForDriver";
import WaitingForDriver from "../../components/WaitingForDriver";
import axios from "axios";
import { io } from "socket.io-client";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import LiveTracking from "../../components/LiveTracking";

const Home = () => {
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);
  const [vehiclePanel, setVehiclePanel] = useState(false);
  const [ConfirmedRidePanel, setConfirmRidePanel] = useState(false);
  const [lookingForDriver, setLookingForDriver] = useState(false);
  const [waitingForDriver, setWaitinForDriver] = useState(false);
  const [pickupSuggestions, setPickupSuggestions] = useState([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState([]);
  const [activeField, setActiveField] = useState(null);
  const [fare, setFare] = useState({});
  const [vehicleType, setvehicleType] = useState(null);
  const [ride, setRide] = useState(null);

  const panelRef = useRef(null);
  const panelCloseRef = useRef(null);
  const vehiclePanelRef = useRef(null);
  const ConfirmedRideRef = useRef(null);
  const lookingForDriverRef = useRef(null);
  const waitingForDriverRef = useRef(null);

  const userId = useSelector((state) => state.user.user?._id);
  const socketRef = useRef(null);
  const navigate = useNavigate();

  // Connect socket once
  useEffect(() => {
    socketRef.current = io(import.meta.env.VITE_BASE_URL);

    if (userId) {
      socketRef.current.emit("join", {
        userType: "user",
        userId: userId,
      });
    }

    return () => {
      socketRef.current.disconnect();
    };
  }, [userId]);

  // Listen for ride-confirmed
  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;

    socket.on("ride-confirmed", (rideData) => {
      console.log("ride-confirmed", rideData);
      setLookingForDriver(false);
      setWaitinForDriver(true);
      setRide(rideData);
    });

    return () => {
      socket.off("ride-confirmed");
    };
  }, []);

  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;

    socket.on("ride-started", (rideData) => {
      setWaitinForDriver(false);
      navigate("/riding", {
        state: {
          ride: rideData,
        },
      });
    });

    return () => {
      socket.off("ride-started");
    };
  }, []);

  // GSAP Animations
  useGSAP(() => {
    gsap.to(panelRef.current, {
      height: panelOpen ? "70%" : "0%",
      opacity: panelOpen ? 1 : 0,
      duration: 0.3,
    });
    gsap.to(panelCloseRef.current, {
      opacity: panelOpen ? 1 : 0,
      duration: 0.3,
    });
  }, [panelOpen]);

  useGSAP(() => {
    gsap.to(vehiclePanelRef.current, {
      y: vehiclePanel ? 0 : "100%",
      duration: 0.3,
    });
  }, [vehiclePanel]);

  useGSAP(() => {
    gsap.to(ConfirmedRideRef.current, {
      y: ConfirmedRidePanel ? 0 : "100%",
      duration: 0.3,
    });
  }, [ConfirmedRidePanel]);

  useGSAP(() => {
    gsap.to(lookingForDriverRef.current, {
      y: lookingForDriver ? 0 : "100%",
      duration: 0.3,
    });
  }, [lookingForDriver]);

  useGSAP(() => {
    gsap.to(waitingForDriverRef.current, {
      y: waitingForDriver ? 0 : "100%",
      duration: 0.3,
    });
  }, [waitingForDriver]);

  // Input Handlers
  const handlePickupChange = async (e) => {
    setPickup(e.target.value);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/map/get-suggestions`,
        {
          params: { input: e.target.value },
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setPickupSuggestions(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDestinationChange = async (e) => {
    setDestination(e.target.value);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/map/get-suggestions`,
        {
          params: { input: e.target.value },
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setDestinationSuggestions(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // API: Estimate Fare
  const findTrip = async () => {
    setVehiclePanel(true);
    setPanelOpen(false);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/rides/get-fare`,
        {
          params: { pickup, destination },
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setFare(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // API: Create Ride
  const createRide = async () => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/rides/create-ride`,
        { pickup, destination, vehicleType },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      console.log("Ride Created:", response.data);
    } catch (error) {
      console.error(
        "Create Ride Error:",
        error.response?.data || error.message
      );
    }
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      {/* Logo */}

      {/* Background Map */}
      <div className="h-full w-full">
        <LiveTracking />
      </div>

      {/* Panel UI */}
      <div className="absolute inset-0 flex flex-col justify-end z-20">
        <div className="bg-white p-6 rounded-t-3xl shadow-md relative">
          <button
            ref={panelCloseRef}
            onClick={() => setPanelOpen(false)}
            className="absolute top-4 right-4 text-2xl text-gray-600 opacity-0 transition-opacity"
          >
            <i className="ri-arrow-down-wide-line"></i>
          </button>

          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Find a trip
          </h2>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <input
              type="text"
              value={pickup}
              onChange={handlePickupChange}
              onClick={() => {
                setPanelOpen(true);
                setActiveField("pickup");
              }}
              placeholder="Add a pick up location"
              className="w-full px-4 py-3 rounded-lg bg-gray-100 border"
            />

            <input
              type="text"
              value={destination}
              onChange={handleDestinationChange}
              onClick={() => {
                setPanelOpen(true);
                setActiveField("destination");
              }}
              placeholder="Enter your destination"
              className="w-full px-4 py-3 rounded-lg bg-gray-100 border"
            />
          </form>
          <button
            onClick={findTrip}
            className="py-2 px-4 bg-black text-white rounded-2xl mt-4 w-full"
          >
            Find Trip
          </button>
        </div>

        {/* Slide Panel */}
        <div
          ref={panelRef}
          className="bg-white overflow-hidden opacity-0 transition-all"
          style={{ height: "0%" }}
        >
          <LocationSearchPanel
            suggestions={
              activeField === "pickup"
                ? pickupSuggestions
                : destinationSuggestions
            }
            setPanelOpen={setPanelOpen}
            setVehiclePanel={setVehiclePanel}
            setPickup={setPickup}
            setDestination={setDestination}
            activeField={activeField}
          />
        </div>
      </div>

      {/* Ride Flow Panels */}
      <div
        ref={vehiclePanelRef}
        className="fixed bottom-0 left-0 w-full z-30 bg-white translate-y-full"
      >
        <VehiclePanel
          selectVehicle={setvehicleType}
          setConfirmRidePanel={setConfirmRidePanel}
          setVehiclePanel={setVehiclePanel}
          fare={fare}
          createRide={createRide}
        />
      </div>

      <div
        ref={ConfirmedRideRef}
        className="fixed bottom-0 left-0 w-full z-30 bg-white translate-y-full"
      >
        <ConfirmedRide
          setConfirmRidePanel={setConfirmRidePanel}
          setLookingForDriver={setLookingForDriver}
          createRide={createRide}
          pickup={pickup}
          destination={destination}
          fare={fare}
          vehicleType={vehicleType}
          ride={ride}
        />
      </div>

      <div
        ref={lookingForDriverRef}
        className="fixed bottom-0 left-0 w-full z-30 bg-white translate-y-full"
      >
        <LookingForDriver
          setLookingForDriver={setLookingForDriver}
          pickup={pickup}
          destination={destination}
          fare={fare}
          vehicleType={vehicleType}
          createRide={createRide}
        />
      </div>

      <div
        ref={waitingForDriverRef}
        className="fixed bottom-0 left-0 w-full z-30 bg-white translate-y-full"
      >
        <WaitingForDriver
          ride={ride}
          waitingForDriver={waitingForDriver}
          setWaitinForDriver={setWaitinForDriver}
        />
      </div>
    </div>
  );
};

export default Home;
