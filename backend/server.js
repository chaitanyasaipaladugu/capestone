require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Example POST route
app.post("/api/check-url", async (req, res) => {
  try {
    const { url, userId } = req.body;

    // Extract features for ML model
    const features = {
      has_ip: url.includes("://") && /\d+\.\d+\.\d+\.\d+/.test(url) ? 1 : 0,
      has_at_symbol: url.includes("@") ? 1 : 0,
      url_length: url.length,
    };

    console.log(`Checking URL: ${url}`);
    console.log(`Features: ${JSON.stringify(features)}`);

    // Send URL to ML service for prediction
    const mlResponse = await axios.post(process.env.ML_SERVICE_URL, {
      features: features,
    });

    console.log(`ML Response: ${JSON.stringify(mlResponse.data)}`);

    // Save to Mongo (non-blocking)
    try {
      const { saveCheckResult } = require("./services/dbService");
      await saveCheckResult(
        url,
        mlResponse.data.prediction,
        mlResponse.data.confidence,
        userId || "anonymous"
      );
    } catch (dbErr) {
      console.warn("DB save failed (continuing):", dbErr?.message || dbErr);
    }

    res.json({
      url,
      prediction: mlResponse.data.prediction,
      confidence: mlResponse.data.confidence,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error checking URL" });
  }
});

// Simple aggregated stats endpoint for frontend dashboard
app.get("/api/stats", async (_req, res) => {
  try {
    const { getStats } = require("./services/dbService");
    const stats = await getStats();
    return res.json(stats);
  } catch (e) {
    return res.status(500).json({ error: "Failed to get stats" });
  }
});

// History endpoint for displaying past URL checks
app.get("/api/history", async (req, res) => {
  try {
    const { getHistory } = require("./services/dbService");
    const { userId } = req.query;
    const history = await getHistory(userId || "anonymous");
    return res.json(history);
  } catch (e) {
    console.error("History error:", e);
    return res.status(500).json({ error: "Failed to get history" });
  }
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Server running on port ${process.env.PORT}`)
    );
  })
  .catch((err) => console.error(err));
