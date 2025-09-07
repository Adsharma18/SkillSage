import React from "react";
import "./Features.css";
import career from "../assets/career.svg";     // Ensure these paths are correct
import college from "../assets/colleges.svg";
import dashboard from "../assets/dashboard.svg";
import stream from "../assets/stream.svg";

const features = [
  { title: "Stream Selection Help", img: stream },
  { title: "Career Path & Job Opportunities", img: career },
  { title: "Explore Colleges", img: college },
  { title: "Personalised Dashboard", img: dashboard },
];

const Features = () => {
  return (
    <section className="features">
      <h2>Our Features</h2>
      <div className="features-grid">
        {features.map((f, index) => (
          <div key={index} className="feature-card">
            <img src={f.img} alt={f.title} />
            <p>{f.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
