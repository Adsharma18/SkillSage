import React from "react";
import "./Footer.css";
import logo from "../assets/logo.svg";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-card">
        <div className="footer-logo">
          <img src={logo} alt="SkillSage Logo" className="logo" />
          <span className="brand"></span>  {/* Added brand text */}
        </div>

        <div className="footer-nav-row">
          <div className="footer-column">
            <h4>Career</h4>
            <a href="/home">Home</a>
          </div>
          <div className="footer-column">
            <h4>Courses</h4>
            <a href="/dashboard">Dashboard</a>
          </div>
          <div className="footer-column">
            <h4>Support</h4>
            <a href="/colleges">Colleges</a>
          </div>
          <div className="footer-column">
            <h4>Contact</h4>
            <a href="/about">About Us</a>
          </div>
        </div>

        <div className="footer-contact">
          <p>Email: info@skillsage.com</p>
          <p>Phone: +91-9052345878</p>
        </div>

        <div className="footer-icons-row">
          <div className="footer-icon home-icon">Home</div>
          <div className="footer-icon courses-icon">Courses</div>
          <div className="footer-icon colleges-icon">Colleges</div>
          <div className="footer-icon dashboard-icon">Dashboard</div>
          <div className="footer-icon profile-icon">Profile</div>
        </div>

        <div className="footer-copy">
          © 2028 SkillSage. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
