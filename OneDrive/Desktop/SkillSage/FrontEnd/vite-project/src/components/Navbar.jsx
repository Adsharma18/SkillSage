import React from "react";
import "./Navbar.css";
import logo from "../assets/logo.svg";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Left: Logo + Brand */}
      <div className="navbar-left">
        <img src={logo} alt="SkillSage Logo" className="logo" />
        <span className="brand"></span>
      </div>

      {/* Center: Navigation Links */}
       <div className="navbar-links">
        <a href="/">Home</a>
        <a href="/dashboard">Dashboard</a>
        <a href="/about">About Us</a>
      </div>

      {/* Right: Login Button */}
      <div className="navbar-right">
        <button className="login-btn">Login</button>
      </div>
    </nav>
  );
};

export default Navbar;
