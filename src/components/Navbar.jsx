import React, { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navbarStyle = {
    display: "flex",
    justifyContent: "space-between",
    padding: "1rem 2rem",
    background: "#222",
    color: "#fff",
    alignItems: "center",
  };

  const navLinksStyle = {
    display: menuOpen ? "flex" : "none",
    gap: "1rem",
    listStyle: "none",
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
  };

  const hamburgerStyle = {
    display: "flex",
    flexDirection: "column",
    cursor: "pointer",
  };

  const hamburgerLine = {
    height: "3px",
    background: "white",
    margin: "4px",
    width: "25px",
  };

  return (
    <nav style={navbarStyle}>
      <div className="logo">Atharva Datar</div>
      <ul style={navLinksStyle}>
        <li><a style={linkStyle} href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
        <li><a style={linkStyle} href="#experience" onClick={() => setMenuOpen(false)}>Experience</a></li>
        <li><a style={linkStyle} href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
        <li><a style={linkStyle} href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
      </ul>
      <div style={hamburgerStyle} onClick={() => setMenuOpen(!menuOpen)}>
        <span style={hamburgerLine}></span>
        <span style={hamburgerLine}></span>
        <span style={hamburgerLine}></span>
      </div>
    </nav>
  );
}
