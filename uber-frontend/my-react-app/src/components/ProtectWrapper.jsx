import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const ProtectWrapper = ({ children }) => {
  const navigate = useNavigate();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/user-login");
    } else {
      setIsChecking(false);
    }
  }, [navigate]);

  if (isChecking) return null; // or show a loader

  return <>{children}</>;
};
