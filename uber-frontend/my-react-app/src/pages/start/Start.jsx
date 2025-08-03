import React from "react";
import { Link } from "react-router-dom";

const Start = () => {
  return (
    <div
      className="min-h-screen flex flex-col justify-between bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/home.png')" }}
    >
      {/* Header Logo */}
      <header className="pt-12 px-6">
        <img
          className="w-20 sm:w-24"
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Uber_logo_2018.svg/800px-Uber_logo_2018.svg.png"
          alt="Uber Logo"
        />
      </header>

      {/* Main Content */}
      <main className="bg-white backdrop-blur-md  px-6 sm:px-10 py-10">
        <h1 className="text-4xl sm:text-5xl font-bold text-black leading-tight mb-6">
          Get started with Uber
        </h1>
        <Link
          to="/user-login"
          className="w-full flex items-center justify-center sm:w-auto bg-black hover:bg-gray-900 transition-colors duration-300 text-white px-8 py-4 rounded-lg text-lg font-semibold"
        >
          Get Started
        </Link>
      </main>
    </div>
  );
};

export default Start;
