import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserContext } from "../context/UserContext";
import backgroundImage from "../assets/background.jpg";
import "../styles/Sign.css";
import { GoogleLogin } from "@react-oauth/google";
//import { jwtDecode } from "jwt-decode";

export default function SignUp() {

  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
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

  /* REMOVED MOCK EMAILS */

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const {
      firstName,
      middleName,
      lastName,
      email,
      phone,
      password,
      confirmPassword,
    } = formData;

    // Mandatory fields check (Middle name optional)
    if (!firstName || !lastName || !email || !phone || !password || !confirmPassword) {
      setError("⚠️ Please fill all required fields.");
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("⚠️ Invalid email format.");
      return;
    }

    // Phone number validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      setError("⚠️ Phone number must be exactly 10 digits.");
      return;
    }

    // Password validation
    if (password.length < 6) {
      setError("⚠️ Password must be at least 6 characters.");
      return;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
      setError("⚠️ Passwords do not match.");
      return;
    }

    // API CALL to Backend
    try {
      const response = await axios.post("/api/auth/register", {
        firstName,
        middleName,
        lastName,
        email,
        phone,
        password
      });

      // Success
      setMessage("✅ Sign up successful! Redirecting...");
      console.log("Sign Up Success:", response.data);

      // Optional: Auto-login or just redirect
      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      console.error("Signup Error:", err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(`⚠️ ${err.response.data.message}`);
      } else {
        setError("⚠️ Signup failed. Please try again.");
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
      {/* Navbar */}
      <header className="navbar">
        <div className="navbar-left">
          <span className="logo-text">Co-guide</span>
        </div>
        <div className="navbar-right">
          <a href="#skills" className="nav-link">
            Build your Skills
          </a>
        </div>
      </header>

      {/* Signup Box */}
      <div className="login-wrapper">
        <div className="login-box">
          <h2 className="login-title">Create Your Account</h2>

          {error && <p style={{ color: "red" }}>{error}</p>}
          {message && <p style={{ color: "green" }}>{message}</p>}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group">
              <label className="login-label">First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="login-input"
                required
              />
            </div>

            <div className="input-group">
              <label className="login-label">Middle Name (Optional)</label>
              <input
                type="text"
                name="middleName"
                value={formData.middleName}
                onChange={handleChange}
                className="login-input"
              />
            </div>

            <div className="input-group">
              <label className="login-label">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="login-input"
                required
              />
            </div>

            <div className="input-group">
              <label className="login-label">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="login-input"
                required
              />
            </div>

            <div className="input-group">
              <label className="login-label">Phone Number</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit phone number"
                className="login-input"
                required
              />
            </div>

            <div className="input-group">
              <label className="login-label">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="login-input"
                required
              />
            </div>

            <div className="input-group">
              <label className="login-label">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="login-input"
                required
              />
            </div>

            <button type="submit" className="login-button">
              Sign Up
            </button>
          </form>

          {/* Google login */}
          <div className="google-login" style={{ marginTop: "25px", display: 'flex', justifyContent: 'center' }}>
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleFailure}
            />
          </div>

          <p className="login-footer">
            Already have an account?{" "}
            <Link to="/login" className="login-link">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
