import React, { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import UserLogin from "./pages/user/UserLogin";
import UserSignup from "./pages/user/UserSignup";
import CaptainSignUp from "./pages/captain/CaptainSignUp";
import CaptainLogin from "./pages/captain/CaptainLogin";
import Start from "./pages/start/Start";
import Home from "./pages/home/Home";
import { Toaster } from "react-hot-toast";
import { ProtectWrapper } from "./components/ProtectWrapper";
import UserLogout from "./pages/user/userLogout";
import CaptinHome from "./pages/home/CaptinHome";
import { CaptainWrapper } from "./components/CaptainWrapper";
import Riding from "./pages/ride/Riding";
import CaptainRiding from "./pages/captain/CaptainRiding";

const App = () => {
  return (
    <main>
      <Toaster />
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/riding" element={<Riding />} />
        <Route path="/captain-riding" element={<CaptainRiding />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/user-signup" element={<UserSignup />} />
        <Route path="/captain-signup" element={<CaptainSignUp />} />
        <Route path="/captain-login" element={<CaptainLogin />} />

        <Route
          path="/home"
          element={
            <ProtectWrapper>
              <Home />
            </ProtectWrapper>
          }
        />

        <Route
          path="/user/logout"
          element={
            <ProtectWrapper>
              <UserLogout />
            </ProtectWrapper>
          }
        />

        <Route
          path="/captain-home"
          element={
            <CaptainWrapper>
              <CaptinHome />
            </CaptainWrapper>
          }
        />

        <Route
          path="/captain/logout"
          element={
            <CaptainWrapper>
              <UserLogout />
            </CaptainWrapper>
          }
        />
      </Routes>
    </main>
  );
};

export default App;
