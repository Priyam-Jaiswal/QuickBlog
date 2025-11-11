import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { token } = useAppContext();

  const handleButtonClick = () => {
    if (token) {
      // If already logged in → go to admin dashboard
      navigate("/admin");
    } else {
      // If not logged in → go to login page
      navigate("/login");
    }
  };

  return (
    <div className="flex justify-between items-center py-5 mx-8 sm:mx-20 xl:mx-32">
      {/* Logo */}
      <img
        onClick={() => navigate("/")}
        src={assets.logo}
        alt="logo"
        className="w-32 sm:w-44 cursor-pointer"
      />

      {/* Auth Button */}
      <button
        onClick={handleButtonClick}
        className="flex items-center gap-2 rounded-full text-sm cursor-pointer bg-primary text-white px-10 py-2.5 hover:bg-primary/90 transition-all"
      >
        {token ? "Dashboard" : "Login"}
        <img src={assets.arrow} className="w-3" alt="arrow" />
      </button>
    </div>
  );
};

export default Navbar;

