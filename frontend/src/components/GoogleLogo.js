import React from "react";
import "../App.css";

export default function GoogleLogo() {
  return (
    <div id="container" style={{ display: "flex", justifyContent: "center", marginBottom: "10px" }}>
      <div id="logo" style={{ display: "flex", gap: "3px" }}>
        <div className="g-line"></div>
        <span className="red"></span>
        <span className="yellow"></span>
        <span className="green"></span>
        <span className="blue"></span>
      </div>
    </div>
  );
}
