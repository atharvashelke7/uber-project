import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import FinishRide from "../../components/FinishRide";
import LiveTracking from "../../components/LiveTracking";

const CaptainRiding = () => {
  const [finishRidePanel, setFinishRidePanel] = useState(false);
  const finishRidePanelRef = useRef(null); // ✅ Corrected useRef
  const { ride } = useLocation().state;

  useGSAP(() => {
    if (finishRidePanel) {
      gsap.to(finishRidePanelRef.current, {
        y: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    } else {
      gsap.to(finishRidePanelRef.current, {
        y: "100%",
        duration: 0.3,
        ease: "power2.in",
      });
    }
  }, [finishRidePanel]);

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-10 bg-white px-6 py-3 flex justify-between items-center shadow-md">
        <Link
          to="/captain-login"
          aria-label="Logout"
          className="w-10 h-10 bg-gray-100 hover:bg-gray-200 text-black flex items-center justify-center rounded-full transition"
        >
          <i className="ri-logout-box-r-line text-xl" />
        </Link>
      </header>

      {/* Main Content */}
      <main className="pt-20 flex-1 flex flex-col">
        {/* Map Section */}
        <div className="flex-1 relative">
          <LiveTracking />
        </div>

        {/* Bottom Info Section */}
        <div
          onClick={() => setFinishRidePanel(true)}
          className="h-24 sm:h-28 bg-yellow-400 flex flex-col sm:flex-row items-center justify-between px-6 py-4 shadow-inner"
        >
          <h4 className="text-xl font-semibold text-black">4 KM Away</h4>
          <button className="mt-2 sm:mt-0 bg-black text-white px-5 py-2 rounded-full text-sm hover:bg-gray-800 transition">
            Complete Ride
          </button>
        </div>

        {/* Slide-up Panel */}
        <div
          ref={finishRidePanelRef}
          className="fixed bottom-0 left-0 w-full h-screen z-30 p-5 bg-white translate-y-full"
        >
          <FinishRide ride={ride} setFinishRidePanel={setFinishRidePanel} />
        </div>
      </main>
    </div>
  );
};

export default CaptainRiding;
