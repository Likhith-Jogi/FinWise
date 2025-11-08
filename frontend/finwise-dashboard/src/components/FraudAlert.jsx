import React, { useState, useEffect } from "react";
import FraudModal from "./FraudModal";

const FraudAlert = ({ alert }) => {
  const [showModal, setShowModal] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (alert) {
      setVisible(true);
      // Auto-hide after 6 seconds
      const timer = setTimeout(() => setVisible(false), 6000);
      return () => clearTimeout(timer);
    }
  }, [alert]);

  // 🎨 Gradient-based background by severity level
  const getColor = () => {
    if (!alert) return "#ccc";
    switch (alert.level) {
      case "high":
        return "linear-gradient(90deg, #ff3b3b, #ff6b6b)";
      case "medium":
        return "linear-gradient(90deg, #ffcc00, #ffdf70)";
      case "low":
        return "linear-gradient(90deg, #4cd964, #34c759)";
      default:
        return "linear-gradient(90deg, #3399ff, #5aa9ff)";
    }
  };

  if (!alert || !visible) return null;

  return (
    <>
      <div className="fraud-banner" style={{ background: getColor() }}>
        <div className="fraud-content">
          <p>{alert.message}</p>
          <button
            className="fraud-btn"
            onClick={() => setShowModal(true)}
          >
            See Why
          </button>
        </div>
      </div>

      <FraudModal
        open={showModal}
        onClose={() => setShowModal(false)}
        data={alert}
      />
    </>
  );
};

export default FraudAlert;
