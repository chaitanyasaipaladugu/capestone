const mongoose = require("mongoose");

const CheckSchema = new mongoose.Schema({
  url: String,
  prediction: String,
  probability: Number,
  userId: String,
  createdAt: { type: Date, default: Date.now },
});

const Check = mongoose.model("Check", CheckSchema);

async function saveCheckResult(
  url,
  prediction,
  probability,
  userId = "anonymous"
) {
  const check = new Check({ url, prediction, probability, userId });
  return await check.save();
}

async function getHistory(userId = "anonymous", limit = 20) {
  return await Check.find({ userId }).sort({ createdAt: -1 }).limit(limit);
}

async function getStats() {
  const phishing = await Check.countDocuments({ prediction: "Phishing" });
  const safe = await Check.countDocuments({ prediction: "Legitimate" });
  return { phishing, safe };
}

module.exports = { saveCheckResult, getStats, getHistory };
