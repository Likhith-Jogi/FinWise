import express from "express";
const router = express.Router();

// ✅ Example trust score generator API
router.get("/", (req, res) => {
  const sampleTrustData = {
    trustScore: 82,
    rating: "Good",
    insights: [
      "You maintain a healthy transaction history.",
      "Low number of flagged transactions in last 3 months.",
      "Average monthly spend within consistent limits."
    ],
    recommendations: [
      "Keep verifying suspicious alerts promptly.",
      "Avoid late credit card payments to increase your score further."
    ]
  };

  res.json(sampleTrustData);
});

export default router;
