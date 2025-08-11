const axios = require("axios");

async function getPhishingPrediction(url) {
  try {
    const response = await axios.post(process.env.ML_SERVICE_URL, { url });
    return response.data; // Expected { prediction: "...", probability: ... }
  } catch (err) {
    console.error("Error calling ML Service:", err.message);
    throw err;
  }
}

module.exports = { getPhishingPrediction };
