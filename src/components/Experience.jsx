import React from "react";

export default function Experience() {
  const sectionStyle = {
    padding: "3rem 1rem",
    textAlign: "center",
  };

  const skillsContainer = {
    display: "flex",
    justifyContent: "center",
    gap: "2rem",
    flexWrap: "wrap",
  };

  const skillCard = {
    background: "white",
    padding: "1rem",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    minWidth: "150px",
  };

  const skills = [
    { name: "HTML", level: "Experienced" },
    { name: "CSS", level: "Experienced" },
    { name: "JavaScript", level: "Intermediate" },
    { name: "React", level: "Intermediate" }
  ];

  return (
    <section id="experience" style={sectionStyle}>
      <h2>Experience</h2>
      <div style={skillsContainer}>
        {skills.map((skill, i) => (
          <div key={i} style={skillCard}>
            <h3>{skill.name}</h3>
            <p>{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
