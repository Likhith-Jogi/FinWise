import express from "express";
const router = express.Router();

// ✅ Route: Explain a transaction or fraud alert
router.post("/", (req, res) => {
  const { type, message } = req.body;

  if (!type || !message) {
    return res.status(400).json({
      success: false,
      message: "Please provide both 'type' and 'message' fields."
    });
  }

  let explanation = "";

  switch (type.toLowerCase()) {
    case "fraud":
      explanation = `This alert likely indicates unusual behavior or an attempted unauthorized access. 
      The system detected: "${message}". 
      Please verify your account activity immediately.`;
      break;

    case "transaction":
      explanation = `This transaction "${message}" may have been flagged for exceeding your normal spending pattern or 
      for being sent to an unknown recipient. Review your transaction history.`;
      break;

    case "trust":
      explanation = `Your trust score changed due to recent activity: "${message}". 
      Regular spending and prompt repayments will help maintain or improve your trust score.`;
      break;

    default:
      explanation = `No specific explanation found for type "${type}". It may be a system notice or generic update.`;
  }

  res.json({
    success: true,
    type,
    originalMessage: message,
    explanation
  });
});

export default router;
