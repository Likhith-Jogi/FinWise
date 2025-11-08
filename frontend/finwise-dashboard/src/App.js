import React, { useState, useEffect } from "react";
import TrustBar from "./components/TrustBar";
import ExplainModal from "./components/ExplainModal";
import FraudAlert from "./components/FraudAlert";

function App() {
  const [message, setMessage] = useState("Checking backend...");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("❌ Backend not reachable"));
  }, []);

  const exampleData = [
    { label: "Merchant", value: "PayFast" },
    { label: "Interest Rate", value: "12%" },
    { label: "Processing Fee", value: "₹199" },
    { label: "Safe to Proceed", value: "✅ Yes" },
  ];

  return (
    <div style={{ textAlign: "center", marginTop: "5%", fontFamily: "Poppins" }}>
      <h1>💸 FinWise Dashboard</h1>
      <p>{message}</p>

      {/* Fraud Alert System */}
      <FraudAlert score={78} />

      {/* Trust Bar */}
      <TrustBar merchant="PayFast Finance" score={78} onExplain={() => setShowModal(true)} />

      {/* Explain Mode */}
      <ExplainModal open={showModal} onClose={() => setShowModal(false)} data={exampleData} />
    </div>
  );
}

export default App;
