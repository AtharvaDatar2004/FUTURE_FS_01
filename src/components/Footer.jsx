import React from "react";

export default function Footer() {
  const footerStyle = {
    backgroundColor: "#f8f9fa",
    padding: "1rem 0",
    textAlign: "center",
    fontSize: "0.9rem",
    color: "#555",
    borderTop: "1px solid #e0e0e0",
    margin: 0
  };

  return (
    <footer style={footerStyle}>
      <p style={{ margin: 0 }}>
        © {new Date().getFullYear()} Atharva Datar, All rights reserved.
      </p>
    </footer>
  );
}
