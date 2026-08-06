
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import ProfileModal from "../components/ProfileModal";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const location = useLocation();
  const { user, logout, profileData } = useContext(UserContext);
  const navigate = useNavigate();

  console.log("Dashboard: User Context Data:", user);

  const email = user.email || location.state?.email || "Student";
  const [showProfile, setShowProfile] = useState(false);

  return (
    <div>
      {/* Navbar */}
      <header className="navbar">
        <div className="navbar-left">
          <span className="brand">Co-Guide</span>
        </div>

        {/* ✅ Logout button at top-right */}
        <div className="navbar-right">
          <button
            className="logout-btn"
            style={{ marginRight: "10px", backgroundColor: "#4a5568" }}
            onClick={() => setShowProfile(true)}
          >
            View Profile
          </button>
          <button
            className="logout-btn"
            onClick={() => {
              logout();
              navigate("/");
            }}
          >
            Logout
          </button>
        </div>
      </header>

      {/* Dashboard Body */}
      <div className="dashboard-wrapper">
        <h2 className="dashboard-title">Welcome, {email.split("@")[0]}!</h2>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h3>⚙️ Update Profile</h3>
            <Link to="/update-profile" className="dashboard-btn">
              Update
            </Link>
          </div>
          <div className="dashboard-card">
            <h3>🧠 Learn a New Concept</h3>
            <Link to="/searchbar" className="dashboard-btn">
              Start
            </Link>

          </div>

          <div className="dashboard-card">
            <h3>📄 Generate Resume</h3>
            <Link to="/generate-resume" className="dashboard-btn">
              Generate
            </Link>
          </div>


          <div className="dashboard-card">
            <h3>🚀 Career Path</h3>
            <Link to="/career" className="dashboard-btn">
              Suggest
            </Link>
          </div>

          <div className="dashboard-card" >
            <h3> 📊Progress Tracking</h3>
            <Link to="/progress-tracking" className="dashboard-btn">
              View
            </Link>
          </div>
          <div className="dashboard-card">
            <h3>🏅 Academic Performance</h3>
            <Link to="/academic-performance" className="dashboard-btn">
              View
            </Link>
          </div>
          <div className="dashboard-card">
            <h3>💬 Feedback</h3>
            <Link to="/feedback" className="dashboard-btn">
              Feedback
            </Link>
          </div>

        </div>
      </div>


      {/* Profile Modal */}
      {
        showProfile && (
          <ProfileModal
            user={profileData}
            onClose={() => setShowProfile(false)}
          />
        )
      }
    </div >
  );
}
