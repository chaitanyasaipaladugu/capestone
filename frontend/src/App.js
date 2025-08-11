import React, { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import Login from "./components/Login";
import URLChecker from "./components/URLChecker";
import Dashboard from "./components/Dashboard";
import HistoryTable from "./components/HistoryTable";

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    if (!supabase || process.env.REACT_APP_DEMO_MODE === "true") {
      setSession({ demo: true });
      return;
    }

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div>
      {!session ? (
        <Login />
      ) : (
        <div
          style={{
            background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
            minHeight: "100vh",
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          }}
        >
          {/* Security Header */}
          <div
            style={{
              background: "linear-gradient(135deg, #2c3e50 0%, #34495e 100%)",
              padding: "20px",
              boxShadow: "0 2px 20px rgba(0,0,0,0.1)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                maxWidth: "1200px",
                margin: "0 auto",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "15px" }}
              >
                <div
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    background:
                      "linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                  }}
                >
                  🛡️
                </div>
                <div>
                  <h1
                    style={{
                      color: "white",
                      margin: 0,
                      fontSize: "28px",
                      fontWeight: "700",
                    }}
                  >
                    SecureGuard AI
                  </h1>
                  <p
                    style={{
                      color: "#bdc3c7",
                      margin: 0,
                      fontSize: "14px",
                    }}
                  >
                    Advanced Phishing Detection & Response Platform
                  </p>
                </div>
              </div>

              <div
                style={{ display: "flex", alignItems: "center", gap: "15px" }}
              >
                <div
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    padding: "10px 15px",
                    borderRadius: "25px",
                    border: "1px solid rgba(255,255,255,0.2)",
                  }}
                >
                  <span style={{ fontSize: "14px", color: "#ecf0f1" }}>
                    👤 {session?.user?.email || "User"}
                  </span>
                </div>
                <button
                  onClick={async () => {
                    try {
                      await supabase?.auth.signOut();
                      setSession(null);
                    } catch (error) {
                      console.error("Logout error:", error);
                    }
                  }}
                  style={{
                    padding: "12px 20px",
                    background:
                      "linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)",
                    color: "white",
                    border: "none",
                    borderRadius: "25px",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: "600",
                    transition: "all 0.3s ease",
                    boxShadow: "0 4px 15px rgba(231, 76, 60, 0.3)",
                  }}
                >
                  🚪 Secure Logout
                </button>
              </div>
            </div>
          </div>

          <div
            style={{ padding: "30px", maxWidth: "1200px", margin: "0 auto" }}
          >
            <URLChecker session={session} />
            <Dashboard session={session} />
            <HistoryTable session={session} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
