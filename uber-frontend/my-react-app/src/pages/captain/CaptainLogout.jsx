import axios from "axios";
import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setLogoutState } from "../../redux/captain/captainSlice";

const CaptainLogout = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/captain/logout`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        localStorage.removeItem("token");
        dispatch(setLogoutState());
        navigate("/captain-login");
        toast.success("Captain Logout Successfully");
      }
    } catch (error) {
      toast.error("Logout failed:", error);
    }
  };
  return (
    <div>
      <div className="flex items-center justify-center">
        <button
          onClick={handleLogout}
          className="py-2 px-3 rounded bg-black text-white"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default CaptainLogout;
