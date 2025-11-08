// src/components/ExplainModal.jsx
import React from "react";
import "./ExplainModal.css";

export default function ExplainModal({ open, onClose, data }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h2>📘 Transaction Details</h2>
        <ul>
          {data.map((item, i) => (
            <li key={i}>
              <strong>{item.label}:</strong> {item.value}
            </li>
          ))}
        </ul>
        <button onClick={onClose} className="modal-close">
          Close
        </button>
      </div>
    </div>
  );
}
