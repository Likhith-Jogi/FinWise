import express from "express";
const router = express.Router();

// ✅ Test route for fraud alerts
router.get("/", (req, res) => {
  const fakeAlerts = [
    {
      id: 1,
      level: "high",
      message: "Suspicious transaction detected on your account",
      reason: "Unusual login location and large withdrawal",
      timestamp: new Date().toISOString(),
      recommendation: "Verify this transaction or freeze the account immediately",
    },
    {
      id: 2,
      level: "medium",
      message: "Duplicate payment identified",
      reason: "Two transactions with same amount and vendor",
      timestamp: new Date().toISOString(),
      recommendation: "Check for accidental double payment",
    },
  ];
  res.json(fakeAlerts);
});

export default router;
