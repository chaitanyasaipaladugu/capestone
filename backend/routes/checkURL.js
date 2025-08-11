const express = require("express");
const router = express.Router();
const { getPhishingPrediction } = require("../services/mlService");
const { saveCheckResult } = require("../services/dbService");

router.post("/", async (req, res) => {
  const { url } = req.body;
  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  try {
    // 1. Get prediction from ML service
    const { prediction, probability } = await getPhishingPrediction(url);

    // 2. Save to MongoDB
    await saveCheckResult(url, prediction, probability);

    // 3. Return result to frontend
    res.json({ url, prediction, probability });
  } catch (err) {
    console.error("Error in /check:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
