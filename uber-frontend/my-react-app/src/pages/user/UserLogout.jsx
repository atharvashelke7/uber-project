import axios from "axios";
import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setLogoutState } from "../../redux/user/userSlice";
import toast from "react-hot-toast";

const UserLogout = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/user/logout`,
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
        navigate("/user-login");
        toast.success("Logout Successfully");
      }
    } catch (error) {
      toast.error("Logout failed:", error);
    }
  };

  return (
    <div className="flex items-center justify-center">
      <button
        onClick={handleLogout}
        className="py-2 px-3 rounded bg-black text-white"
      >
        Logout
      </button>
    </div>
  );
};

export default UserLogout;
