import React, { useEffect, useState } from "react";
import axios from "axios";

function HistoryTable({ session }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const userId = session?.user?.id || "demo";
        const res = await axios.get(
          `http://localhost:4000/api/history?userId=${userId}`
        );
        setHistory(res.data);
      } catch (err) {
        console.error("Error fetching history:", err);
      }
    };
    fetchHistory();
  }, [session]);

  return (
    <div
      style={{
        marginTop: "30px",
        padding: "30px",
        background: "white",
        borderRadius: "16px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        border: "1px solid #e1e8ed",
      }}
    >
      {/* Header Section */}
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
            background: "linear-gradient(135deg, #9b59b6 0%, #8e44ad 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
          }}
        >
          📊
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
            Security Scan History
          </h3>
          <p
            style={{
              color: "#7f8c8d",
              margin: 0,
              fontSize: "14px",
            }}
          >
            Recent URL security assessments and threat analysis
          </p>
        </div>
      </div>

      {history.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "60px 20px",
            background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
            borderRadius: "12px",
            border: "2px dashed #bdc3c7",
          }}
        >
          <div style={{ fontSize: "48px", marginBottom: "20px" }}>🔍</div>
          <h4
            style={{
              color: "#34495e",
              margin: "0 0 10px 0",
              fontSize: "20px",
              fontWeight: "600",
            }}
          >
            No Scans Yet
          </h4>
          <p
            style={{
              color: "#7f8c8d",
              margin: 0,
              fontSize: "16px",
            }}
          >
            Start scanning URLs to see your security history here
          </p>
        </div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          {/* Modern Card-based History */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "15px" }}
          >
            {history.map((check, index) => (
              <div
                key={index}
                style={{
                  padding: "20px",
                  background:
                    check.prediction === "Phishing"
                      ? "linear-gradient(135deg, #ffe6e6 0%, #ffcccc 100%)"
                      : "linear-gradient(135deg, #e8f5e8 0%, #d4edda 100%)",
                  borderRadius: "12px",
                  border: `2px solid ${
                    check.prediction === "Phishing" ? "#e74c3c" : "#27ae60"
                  }`,
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "15px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <div style={{ fontSize: "24px" }}>
                      {check.prediction === "Phishing" ? "🚨" : "🛡️"}
                    </div>
                    <div>
                      <div
                        style={{
                          background:
                            check.prediction === "Phishing"
                              ? "#e74c3c"
                              : "#27ae60",
                          color: "white",
                          padding: "4px 12px",
                          borderRadius: "20px",
                          fontSize: "12px",
                          fontWeight: "700",
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                        }}
                      >
                        {check.prediction === "Phishing"
                          ? "⚠️ THREAT"
                          : "✅ SAFE"}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      background: "rgba(255,255,255,0.8)",
                      padding: "8px 16px",
                      borderRadius: "20px",
                      border: "1px solid rgba(0,0,0,0.1)",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#2c3e50",
                      }}
                    >
                      🎯{" "}
                      {check.probability
                        ? `${check.probability.toFixed(1)}%`
                        : "N/A"}
                    </span>
                  </div>
                </div>

                <div style={{ marginBottom: "12px" }}>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#7f8c8d",
                      fontWeight: "600",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                      marginBottom: "5px",
                    }}
                  >
                    🌐 SCANNED URL
                  </div>
                  <div
                    style={{
                      background: "rgba(255,255,255,0.9)",
                      padding: "10px 15px",
                      borderRadius: "8px",
                      fontSize: "14px",
                      fontFamily: "monospace",
                      color: "#2c3e50",
                      wordBreak: "break-all",
                      border: "1px solid rgba(0,0,0,0.1)",
                    }}
                  >
                    {check.url}
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#7f8c8d",
                      fontWeight: "500",
                    }}
                  >
                    🕒 {new Date(check.createdAt).toLocaleString()}
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#95a5a6",
                      fontWeight: "500",
                    }}
                  >
                    Scan #{history.length - index}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Footer */}
          <div
            style={{
              marginTop: "25px",
              padding: "20px",
              background: "linear-gradient(135deg, #34495e 0%, #2c3e50 100%)",
              borderRadius: "12px",
              color: "white",
              textAlign: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ fontSize: "24px", fontWeight: "700" }}>
                  {history.length}
                </div>
                <div style={{ fontSize: "12px", opacity: 0.8 }}>
                  Total Scans
                </div>
              </div>
              <div>
                <div style={{ fontSize: "24px", fontWeight: "700" }}>
                  {history.filter((h) => h.prediction === "Phishing").length}
                </div>
                <div style={{ fontSize: "12px", opacity: 0.8 }}>
                  Threats Detected
                </div>
              </div>
              <div>
                <div style={{ fontSize: "24px", fontWeight: "700" }}>
                  {history.filter((h) => h.prediction === "Legitimate").length}
                </div>
                <div style={{ fontSize: "12px", opacity: 0.8 }}>Safe Sites</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HistoryTable;
