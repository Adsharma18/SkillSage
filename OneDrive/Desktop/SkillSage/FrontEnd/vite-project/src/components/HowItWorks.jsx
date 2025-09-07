import React from "react";
import "./HowItWorks.css";
import signupIcon from "../assets/signup.svg";        // Replace with your actual icons
import guidanceIcon from "../assets/guidance.svg";
import successIcon from "../assets/success.svg";

// Arrow SVG component
const Arrow = () => (
  <svg width="80" height="24" viewBox="0 0 80 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="arrow">
    <path d="M4 12h70M70 12l-6-6m6 6l-6 6" stroke="#a163e6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);


const steps = [
  { label: "Sign up for free", icon: signupIcon },
  { label: "Get Guidance", icon: guidanceIcon },
  { label: "Achieve Success", icon: successIcon }
];

const HowItWorks = () => (
  <section className="howitworks">
    <h2>How It Works</h2>
    <div className="howitworks-steps">
      <div className="howitworks-step">
        <div className="step-icon-wrap">
          <img src={steps[0].icon} alt={steps[0].label} />
        </div>
        <p>{steps[0].label}</p>
      </div>
      <Arrow />
      <div className="howitworks-step">
        <div className="step-icon-wrap">
          <img src={steps[1].icon} alt={steps[1].label} />
        </div>
        <p>{steps[1].label}</p>
      </div>
      <Arrow />
      <div className="howitworks-step">
        <div className="step-icon-wrap">
          <img src={steps[2].icon} alt={steps[2].label} />
        </div>
        <p>{steps[2].label}</p>
      </div>
    </div>
  </section>
);

export default HowItWorks;
