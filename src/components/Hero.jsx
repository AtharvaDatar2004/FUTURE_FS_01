import React from "react";
import profilePic from "../assets/profile.jpg";

export default function Hero() {
  const heroStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "3rem",
    gap: "2rem",
    flexWrap: "wrap",
  };

  const heroTextStyle = {
    maxWidth: "400px",
  };

  const btnPrimary = {
    background: "#007bff",
    color: "white",
    padding: "0.5rem 1rem",
    textDecoration: "none",
    borderRadius: "4px",
    margin: "0.5rem",
    display: "inline-block",
  };

  const btn = {
    padding: "10px 20px",
    background: "#4CAF50",
    color: "#fff",
    borderRadius: "5px",
    textDecoration: "none",
    fontWeight: "bold",
    display: "inline-block",
    margin: "0.5rem",
  };

  const btnSecondary = {
    background: "transparent",
    border: "2px solid #007bff",
    color: "#007bff",
    padding: "0.5rem 1rem",
    textDecoration: "none",
    borderRadius: "4px",
    margin: "0.5rem",
    display: "inline-block",
  };

  const imgStyle = {
    width: "200px",
    borderRadius: "50%",
  };

  return (
    <section id="hero" style={heroStyle}>
      <div style={heroTextStyle}>
        <p>Hello, I'm</p>
        <h1>Atharva Datar</h1>
        <p>Fullstack Developer</p>
        <div>
          <a href="#projects" style={btnSecondary}>My Projects</a>
          <a href="#contact" style={btnPrimary}>Contact Info</a>
          {/* Functional download button */}
          <a 
            href="/Resume_Atharva.pdf" 
            download="Atharva_Datar_Resume.pdf" 
            style={btn}
          >
            📄 Download Resume
          </a>
        </div>
      </div>
      <div>
        <img src={profilePic} alt="Profile" style={imgStyle} />
      </div>
    </section>
  );
}
