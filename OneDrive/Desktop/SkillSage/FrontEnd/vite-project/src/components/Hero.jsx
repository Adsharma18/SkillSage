import React from "react";
import "./Hero.css";
import swirl from "../assets/swirl.svg"; // Update path as needed

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>
          Your Adaptive <span className="highlight">AI-Powered</span>
          <br />
          Career Planner
        </h1>
        <div className="hero-buttons">
          <button className="btn-primary">Get Started</button>
          <button className="btn-secondary">Sign Up</button>
        </div>
      </div>
      <div className="hero-image">
        <img src={swirl} alt="Purple swirl" />
      </div>
    </section>
  );
};

export default Hero;
