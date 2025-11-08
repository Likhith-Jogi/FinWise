// src/components/TrustBar.jsx
import React from "react";
import "./TrustBar.css";

export default function TrustBar({ merchant = "PayFast", score = 78, onExplain }) {
  const getColor = () => {
    if (score >= 80) return "#00B37E";
    if (score >= 60) return "#FFB020";
    return "#FF4D4F";
  };

  return (
    <div className="trustbar">
      <div className="trustbar-header">
        <h3>{merchant}</h3>
        <p style={{ color: getColor() }}>Trust Score • {score}/100</p>
      </div>

      <div className="trustbar-meter">
        <div className="trustbar-fill" style={{ width: `${score}%`, background: getColor() }} />
      </div>

      <button onClick={onExplain} className="trustbar-btn">
        Explain This
      </button>
    </div>
  );
}
