import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import axios from "axios";
import { setCaptain, setLoading } from "../redux/captain/captainSlice";
import toast from "react-hot-toast";

export const CaptainWrapper = ({ children }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/captain-login");
      return;
    }

    const fetchCaptainProfile = async () => {
      dispatch(setLoading(true));

      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/captain/captainProfile`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.status === 200) {
          dispatch(setCaptain(response.data)); 
        }
      } catch (error) {
        toast.error("Error fetching captain profile:", error);
        localStorage.removeItem("token");
        navigate("/captain-login");
      } finally {
        dispatch(setLoading(false));
        setIsChecking(false);
      }
    };

    fetchCaptainProfile();
  }, [navigate, dispatch]);

  if (isChecking) return <div>Loading...</div>;

  return <>{children}</>;
};
