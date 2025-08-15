import React from "react";

export default function Contact() {
  const sectionStyle = {
    padding: "3rem 1rem",
    textAlign: "center",
  };

  const linkStyle = {
    color: "#007bff",
    textDecoration: "none",
  };

  return (
    <section id="contact" style={sectionStyle}>
      <h2>Contact Me</h2>
      {/* <p>Email: <a href="mailto:example@gmail.com" style={linkStyle}>example@gmail.com</a></p> */}
      <p>LinkedIn: <a href="https://www.linkedin.com/in/atharvadatar28/" style={linkStyle}>Atharva Datar</a></p>
    </section>
  );
}
