import React from "react";
import aboutImg from "../assets/about.jpg";

export default function About() {
  const sectionStyle = {
    padding: "3rem 1rem",
    textAlign: "center",
  };

  const contentStyle = {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: "2rem",
  };

  const imgStyle = {
    width: "300px",
    borderRadius: "8px",
  };

  const textStyle = {
    maxWidth: "500px",
  };

  return (
    <section id="about" style={sectionStyle}>
      <h2>About Me</h2>
      <div style={contentStyle}>
        <img src={aboutImg} alt="About" style={imgStyle} />
        <p style={textStyle}>
          I’m a passionate Fullstack developer with experience in HTML, CSS, JavaScript, 
          and React. I love building beautiful and user-friendly interfaces that make 
          a difference.
        </p>
      </div>
    </section>
  );
}
