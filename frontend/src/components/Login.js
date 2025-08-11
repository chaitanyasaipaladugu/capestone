import React, { useState } from "react";
import { supabase } from "../supabaseClient";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleAuth = async () => {
    if (!email.trim()) {
      alert("Please enter a valid email address");
      return;
    }
    if (!password.trim()) {
      alert("Please enter a password");
      return;
    }
    if (isSignUp && password.length < 6) {
      alert("Password must be at least 6 characters long");
      return;
    }

    setLoading(true);
    try {
      let result;
      if (isSignUp) {
        result = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
          },
        });
      } else {
        result = await supabase.auth.signInWithPassword({
          email,
          password,
        });
      }

      if (result.error) {
        console.error("Auth error:", result.error.message);
        alert(`Authentication Error: ${result.error.message}`);
      } else {
        if (isSignUp) {
          if (result.data?.user && !result.data?.session) {
            alert(
              "Account created! Please check your email and click the confirmation link to activate your account."
            );
          } else {
            alert("Account created successfully! You are now logged in.");
          }
        } else {
          alert("Login successful! Welcome back.");
        }
      }
    } catch (err) {
      console.error("Unexpected error:", err);
      alert("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          padding: "50px",
          borderRadius: "16px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
          backgroundColor: "white",
          minWidth: "450px",
          maxWidth: "500px",
          border: "1px solid #e1e8ed",
        }}
      >
        {/* Security Icon */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <div
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              margin: "0 auto 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "40px",
            }}
          >
            🛡️
          </div>
        </div>

        <h1
          style={{
            textAlign: "center",
            color: "#2c3e50",
            marginBottom: "8px",
            fontSize: "28px",
            fontWeight: "700",
          }}
        >
          SecureGuard AI
        </h1>
        <p
          style={{
            textAlign: "center",
            color: "#7f8c8d",
            marginBottom: "10px",
            fontSize: "14px",
          }}
        >
          Advanced Phishing Detection & Response Platform
        </p>
        <h2
          style={{
            textAlign: "center",
            color: "#34495e",
            marginBottom: "35px",
            fontSize: "22px",
            fontWeight: "600",
          }}
        >
          {isSignUp ? "🔐 Create Secure Account" : "🔑 Secure Login"}
        </h2>

        {/* Auth Mode Toggle */}
        <div style={{ marginBottom: "30px", textAlign: "center" }}>
          <div
            style={{
              display: "inline-flex",
              border: "2px solid #e74c3c",
              borderRadius: "12px",
              overflow: "hidden",
              background: "#f8f9fa",
            }}
          >
            <button
              onClick={() => {
                setIsSignUp(false);
                setPassword("");
                setEmail("");
              }}
              style={{
                padding: "12px 24px",
                backgroundColor: !isSignUp ? "#e74c3c" : "transparent",
                color: !isSignUp ? "white" : "#e74c3c",
                border: "none",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "600",
                transition: "all 0.3s ease",
              }}
            >
              🔑 Sign In
            </button>
            <button
              onClick={() => {
                setIsSignUp(true);
                setPassword("");
                setEmail("");
              }}
              style={{
                padding: "12px 24px",
                backgroundColor: isSignUp ? "#e74c3c" : "transparent",
                color: isSignUp ? "white" : "#e74c3c",
                border: "none",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "600",
                transition: "all 0.3s ease",
              }}
            >
              🔐 Sign Up
            </button>
          </div>
        </div>

        {/* Email Input */}
        <div style={{ marginBottom: "20px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              color: "#2c3e50",
              fontSize: "14px",
              fontWeight: "600",
            }}
          >
            📧 Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your secure email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            style={{
              width: "100%",
              padding: "16px",
              border: "2px solid #bdc3c7",
              borderRadius: "12px",
              fontSize: "16px",
              boxSizing: "border-box",
              opacity: loading ? 0.6 : 1,
              transition: "border-color 0.3s ease",
              backgroundColor: "#f8f9fa",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#e74c3c")}
            onBlur={(e) => (e.target.style.borderColor = "#bdc3c7")}
          />
        </div>

        {/* Password Input */}
        <div style={{ marginBottom: "30px" }}>
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              color: "#2c3e50",
              fontSize: "14px",
              fontWeight: "600",
            }}
          >
            🔒 Password{" "}
            {isSignUp && (
              <span style={{ color: "#e74c3c" }}>(min. 6 characters)</span>
            )}
          </label>
          <div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder={
                isSignUp ? "Create a strong password" : "Enter your password"
              }
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              style={{
                width: "100%",
                padding: "16px 50px 16px 16px",
                border: "2px solid #bdc3c7",
                borderRadius: "12px",
                fontSize: "16px",
                boxSizing: "border-box",
                opacity: loading ? 0.6 : 1,
                transition: "border-color 0.3s ease",
                backgroundColor: "#f8f9fa",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#e74c3c")}
              onBlur={(e) => (e.target.style.borderColor = "#bdc3c7")}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "15px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>
        </div>

        <button
          onClick={handleAuth}
          disabled={!email.trim() || !password.trim() || loading}
          style={{
            width: "100%",
            padding: "18px",
            background:
              !email.trim() || !password.trim() || loading
                ? "#bdc3c7"
                : "linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontSize: "18px",
            fontWeight: "700",
            cursor:
              !email.trim() || !password.trim() || loading
                ? "not-allowed"
                : "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 15px rgba(231, 76, 60, 0.3)",
          }}
        >
          {loading && <span>⏳</span>}
          {loading
            ? "Processing..."
            : isSignUp
            ? "🔐 Create Secure Account"
            : "🔑 Sign In Securely"}
        </button>

        <div
          style={{
            marginTop: "25px",
            padding: "15px",
            backgroundColor: "#ecf0f1",
            borderRadius: "8px",
            border: "1px solid #bdc3c7",
          }}
        >
          <p
            style={{
              textAlign: "center",
              color: "#7f8c8d",
              fontSize: "13px",
              margin: "0",
              lineHeight: "1.4",
            }}
          >
            🛡️ <strong>Secure Authentication:</strong>
            <br />
            {isSignUp
              ? "Your account will be protected with enterprise-grade encryption"
              : "Your credentials are encrypted and securely transmitted"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
