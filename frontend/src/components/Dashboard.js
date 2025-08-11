import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Dashboard({ session }) {
  const [stats, setStats] = useState({ phishing: 0, safe: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const res = await axios.get("http://localhost:4000/api/stats");
      setStats(res.data);
    };
    fetchStats();
  }, []);

  const data = {
    labels: ["Phishing", "Safe"],
    datasets: [
      {
        data: [stats.phishing, stats.safe],
        backgroundColor: ["#ff4d4d", "#4dff4d"],
      },
    ],
  };

  return (
    <div
      style={{
        marginBottom: "30px",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px",
      }}
    >
      <h3 style={{ color: "#333", textAlign: "center" }}>
        Detection Statistics
      </h3>
      <div style={{ width: "300px", height: "300px", margin: "0 auto" }}>
        <Pie
          data={data}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "bottom",
              },
            },
          }}
        />
      </div>
      <div
        style={{
          textAlign: "center",
          marginTop: "15px",
          fontSize: "14px",
          color: "#666",
        }}
      >
        <p>
          Total Phishing: {stats.phishing} | Total Safe: {stats.safe}
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
