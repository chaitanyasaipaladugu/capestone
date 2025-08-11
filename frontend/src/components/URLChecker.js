import React, { useState } from "react";
import axios from "axios";

function URLChecker({ session }) {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);

  const handleCheck = async () => {
    try {
      const res = await axios.post("http://localhost:4000/api/check-url", {
        url,
        userId: session?.user?.id || "demo",
      });
      setResult(res.data);
    } catch (err) {
      console.error("Error checking URL:", err);
    }
  };

  return (
    <div
      style={{
        marginBottom: "30px",
        padding: "30px",
        background: "white",
        borderRadius: "16px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        border: "1px solid #e1e8ed",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
          marginBottom: "25px",
        }}
      >
        <div
          style={{
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #3498db 0%, #2980b9 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
          }}
        >
          🔍
        </div>
        <div>
          <h3
            style={{
              color: "#2c3e50",
              margin: 0,
              fontSize: "24px",
              fontWeight: "700",
            }}
          >
            URL Security Scanner
          </h3>
          <p
            style={{
              color: "#7f8c8d",
              margin: 0,
              fontSize: "14px",
            }}
          >
            Analyze any URL for potential phishing threats
          </p>
        </div>
      </div>

      <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="🌐 Enter URL to scan (e.g., https://suspicious-site.com)"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={{
            flex: 1,
            padding: "16px 20px",
            border: "2px solid #bdc3c7",
            borderRadius: "12px",
            fontSize: "16px",
            backgroundColor: "#f8f9fa",
            transition: "border-color 0.3s ease",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#3498db")}
          onBlur={(e) => (e.target.style.borderColor = "#bdc3c7")}
        />
        <button
          onClick={handleCheck}
          disabled={!url.trim()}
          style={{
            padding: "16px 30px",
            background: !url.trim()
              ? "#bdc3c7"
              : "linear-gradient(135deg, #3498db 0%, #2980b9 100%)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            cursor: !url.trim() ? "not-allowed" : "pointer",
            fontSize: "16px",
            fontWeight: "700",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 15px rgba(52, 152, 219, 0.3)",
          }}
        >
          🔍 Scan URL
        </button>
      </div>

      {result && (
        <div
          style={{
            padding: "25px",
            background:
              result.prediction === "Phishing"
                ? "linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)"
                : "linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            border: "none",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "50px", marginBottom: "15px" }}>
              {result.prediction === "Phishing" ? "🚨" : "🛡️"}
            </div>
            <p
              style={{
                margin: "0 0 10px 0",
                fontSize: "24px",
                fontWeight: "700",
                color: "white",
              }}
            >
              {result.prediction === "Phishing"
                ? "⚠️ PHISHING THREAT DETECTED"
                : "✅ WEBSITE IS SECURE"}
            </p>
            <div
              style={{
                background: "rgba(255,255,255,0.2)",
                padding: "12px 20px",
                borderRadius: "25px",
                display: "inline-block",
                marginBottom: "10px",
              }}
            >
              <p
                style={{
                  margin: "0",
                  fontSize: "16px",
                  fontWeight: "600",
                  color: "white",
                }}
              >
                🎯 Confidence:{" "}
                {result.confidence ? result.confidence.toFixed(1) : "N/A"}%
              </p>
            </div>
            <p
              style={{
                margin: "10px 0 0 0",
                fontSize: "14px",
                color: "rgba(255,255,255,0.9)",
                fontStyle: "italic",
              }}
            >
              {result.prediction === "Phishing"
                ? "🚫 Do NOT enter personal information on this site"
                : "✅ This website appears to be legitimate and safe"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default URLChecker;
