import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const FraudModal = ({ open, onClose, data }) => {
  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fraud-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="fraud-modal-container"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()} // prevent close on inner click
        >
          <div className="fraud-modal-header">
            <h2>Fraud Detection Alert</h2>
            <button className="fraud-modal-close" onClick={onClose}>
              ✕
            </button>
          </div>

          <div className="fraud-modal-body">
            <p><strong>Alert Level:</strong> {data.level?.toUpperCase() || "N/A"}</p>
            <p><strong>Reason:</strong> {data.reason || "No detailed reason available."}</p>
            <p><strong>Timestamp:</strong> {data.timestamp || new Date().toLocaleString()}</p>

            {data.recommendation && (
              <div className="fraud-recommendation">
                <strong>Suggested Action:</strong>
                <p>{data.recommendation}</p>
              </div>
            )}
          </div>

          <div className="fraud-modal-footer">
            <button className="fraud-modal-btn" onClick={onClose}>
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default FraudModal;
