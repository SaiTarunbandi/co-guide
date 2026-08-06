
import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserContext } from "../context/UserContext";
import backgroundImage from "../assets/background.jpg";
import "../App.css";
import { GoogleLogin } from "@react-oauth/google";
//import { jwtDecode } from "jwt-decode";

export default function LoginPage() {
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");



  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const response = await axios.post("/api/auth/google-login", {
        token: credentialResponse.credential
      });

      console.log("Google Login Success:", response.data);
      setUser(response.data.user); // Set user context with backend-verified user data
      navigate("/dashboard");
    } catch (err) {
      console.error("Google Login Error:", err);
      setError("Failed to process Google login.");
    }
  };

  const handleGoogleFailure = () => {
    console.error("Google Login Failed");
    setError("Google login failed. Please try again.");
  };



  const handleSubmit = async (e) => {
    e.preventDefault();

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // API CALL to Backend
    try {
      const response = await axios.post("/api/auth/login", {
        email,
        password
      });

      // Success
      setError("");
      // Assuming response.data.user contains the user info to store in context
      console.log("Login Success:", response.data);

      setUser(response.data.user || { email });

      navigate("/dashboard", { state: { email } }); // Pass email to dashboard via state as backup

    } catch (err) {
      console.error("Login Error:", err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(`⚠️ ${err.response.data.message}`);
      } else {
        setError("⚠️ Login failed. Please check your credentials.");
      }

    }
  };

  return (
    <div style={{
      backgroundImage: `url(${backgroundImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundAttachment: "fixed",
      minHeight: "100vh"
    }}>
      <header className="navbar">
        <span className="logo-text">Co-Guide</span>
      </header>

      <div className="login-wrapper">
        <div className="login-box">
          <h2 className="login-title">Login to Your Account</h2>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group">
              <label className="login-label">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="login-input"
              />
            </div>

            <div className="input-group">
              <label className="login-label">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="login-input"
              />
            </div>

            {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}

            <button type="submit" className="login-button">
              Continue
            </button>
          </form>

          <p className="login-footer">
            Don’t have an account? <Link to="/signup">Sign Up</Link>
          </p>

          <div className="google-login" style={{ marginTop: "25px", display: 'flex', justifyContent: 'center' }}>
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleFailure}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
