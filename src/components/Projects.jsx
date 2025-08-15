import React from "react";

export default function Projects() {
  const sectionStyle = {
    padding: "3rem 1rem",
    textAlign: "center",
  };

  const listStyle = {
    listStyle: "none",
    padding: 0,
    margin: "1rem auto",
    maxWidth: "400px",
    textAlign: "left",
  };

  const listItemStyle = {
    background: "white",
    padding: "0.8rem 1rem",
    margin: "0.5rem 0",
    borderRadius: "6px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  };

  const projects = [
    "Agricultural Analysis on PowerBI",
    "Portfolio Website",
    "E-Commerce Store",
    "Attendance management System",
    "Student Database Management"
  ];

  return (
    <section id="projects" style={sectionStyle}>
      <h2>Projects</h2>
      <ul style={listStyle}>
        {projects.map((project, i) => (
          <li key={i} style={listItemStyle}>
            {project}
          </li>
        ))}
      </ul>
    </section>
  );
}
