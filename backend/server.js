import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import bodyParser from "body-parser";
import connectDB from "./utils/db.js";
import fraudRoutes from "./routes/fraud.js";
import trustRoutes from "./routes/trust.js";
import authRoutes from "./routes/auth.js";
import explainRoutes from "./routes/explain.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Routes
app.use("/api/fraud", fraudRoutes);
app.use("/api/trust", trustRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/explain", explainRoutes);

// Base route
app.get("/", (req, res) => {
  res.send("✅ FinWise Backend Server is Running!");
});

// Connect DB & Start Server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
});
