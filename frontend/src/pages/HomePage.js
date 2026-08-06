import React from "react";
import { Link } from "react-router-dom";
import backgroundImage from "../assets/background.jpg";
import "../style.css";

export default function HomePage() {
  return (
    <div className="page" style={{
      backgroundImage: `url(${backgroundImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundAttachment: "fixed",
      minHeight: "100vh"
    }}>
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">Co-Guide</div>
        <div className="auth-buttons">
          <Link to="/login">
            <button>Login</button>
          </Link>
          <Link to="/signup">
            <button>Sign Up</button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h1>Your AI Academic Companion</h1>
        <p>
          Co-Guide helps you learn smarter — from topic explanations and quizzes
          to career recommendations and resume generation. Empower your academic
          journey with personalized AI-driven guidance.
        </p>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature">
          <h3>Smart Explanations</h3>
          <p>
            Get AI-generated step-by-step explanations for any topic you enter,
            tailored to your learning pace.
          </p>
        </div>

        <div className="feature">
          <h3>Auto Quizzes</h3>
          <p>
            Test your understanding instantly with automatically generated
            quizzes and progress tracking.
          </p>
        </div>

        <div className="feature">
          <h3>Career & Resume</h3>
          <p>
            Receive personalized career path suggestions and generate a
            professional resume from your skills.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer>
        &copy; 2025 Co-Guide | Designed for students
      </footer>
    </div>
  );
}
