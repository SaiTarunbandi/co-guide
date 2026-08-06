import React, { useContext, useEffect } from "react";
import { UserContext } from "../context/UserContext";
import { Link, useNavigate } from "react-router-dom";
import backgroundImage from "../assets/background.jpg";
import "../styles/Dashboard.css"; // Reuse dashboard styles for cards
import "../styles/GenerateResume.css"; // Reuse for glass effect

const AcademicPerformance = () => {
    const { profileData } = useContext(UserContext);
    const navigate = useNavigate();

    useEffect(() => {
        // Congratulations blast!
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                clearInterval(interval);
                return;
            }

            const particleCount = 50 * (timeLeft / duration);

            // Safe check for confetti (handles missing module at runtime)
            try {
                const confetti = window.confetti;
                if (typeof confetti === 'function') {
                    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
                    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
                }
            } catch (e) {
                // Ignore errors
            }
        }, 250);

        return () => clearInterval(interval);
    }, []);

    const formatSkillList = (skills) => {
        if (!skills || skills.length === 0) return <li>No technical skills added yet.</li>;
        return skills.map((skill, index) => (
            <li key={index} style={{ marginBottom: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>{skill.name}</span>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <strong style={{ color: "#28a745" }}>{skill.calculatedPoints || skill.points} pts</strong>
                </div>
            </li>
        ));
    };

    return (
        <div className="page" style={{
            minHeight: "100vh",
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
            color: "white"
        }}>
            <header className="navbar">
                <div className="navbar-left">
                    <span className="brand">Co-Guide</span>
                    <span className="back-link" onClick={() => navigate("/dashboard")}>
                        ← Back to Dashboard
                    </span>
                </div>
                <div className="navbar-right">Academic Performance</div>
            </header>

            <div className="container" style={{ marginTop: "50px", maxWidth: "1000px" }}>
                <h1 style={{ fontSize: "2.5rem", textAlign: "center", marginBottom: "10px", color: "white", textShadow: "1px 1px 2px black" }}>
                    🎉 Excellent! You have learned a lot 🎉
                </h1>
                <p style={{ textAlign: "center", color: "#f0f0f0", fontSize: "1.2rem", marginBottom: "40px" }}>
                    Here is a summary of your Academic Performance and Skills
                </p>

                <div className="dashboard-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))" }}>
                    {/* Education Card */}
                    <div className="dashboard-card" style={{ borderTop: "4px solid #007bff", textAlign: "left" }}>
                        <h3 style={{ textAlign: "center" }}>🎓 Education Details</h3>
                        <div style={{ padding: "10px", marginTop: "15px" }}>
                            {profileData && Array.isArray(profileData.education) && profileData.education.length > 0 ? (
                                profileData.education.map((edu, index) => (
                                    <div key={index} style={{
                                        backgroundColor: "rgba(0,123,255,0.05)",
                                        padding: "15px",
                                        borderRadius: "8px",
                                        marginBottom: "15px",
                                        border: "1px solid rgba(0,123,255,0.1)"
                                    }}>
                                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "5px" }}>
                                            <strong style={{ color: "#007bff", fontSize: "1.1rem" }}>{edu.level}</strong>
                                            <span style={{ fontWeight: "bold", color: "#555" }}>{edu.year}</span>
                                        </div>
                                        <p style={{ margin: "3px 0", color: "#333" }}>{edu.institution}</p>
                                        <p style={{ margin: "3px 0", fontWeight: "bold", color: "#28a745" }}>Score: {edu.percentage}</p>
                                    </div>
                                ))
                            ) : (
                                <p style={{ textAlign: "center", color: "#666" }}>No education details found. Please update your profile.</p>
                            )}
                        </div>
                    </div>

                    {/* Technical Skills Card */}
                    <div className="dashboard-card" style={{ borderTop: "4px solid #28a745", textAlign: "left" }}>
                        <h3 style={{ textAlign: "center" }}>🛠️ Technical Skills</h3>
                        <div style={{
                            backgroundColor: "rgba(40,167,69,0.1)",
                            padding: "20px",
                            borderRadius: "8px",
                            marginTop: "15px",
                            minHeight: "200px",
                            maxHeight: "400px",
                            overflowY: "auto"
                        }}>
                            <ul style={{ paddingLeft: "10px", listStyle: "none", color: "#333", fontSize: "1.05rem" }}>
                                {profileData && profileData.skillsWithPoints && profileData.skillsWithPoints.length > 0 ? (
                                    formatSkillList(profileData.skillsWithPoints)
                                ) : (
                                    <li>No technical skills found. Please update your profile.</li>
                                )}
                            </ul>
                        </div>
                        <p style={{ textAlign: "center", color: "#666", marginTop: "15px", fontSize: "0.9rem" }}>
                            Skills extracted from your professional profile.
                        </p>
                    </div>
                </div>

                <div style={{
                    backgroundColor: "rgba(40, 167, 69, 0.9)",
                    padding: "20px",
                    borderRadius: "12px",
                    marginTop: "30px",
                    display: "inline-block",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.3)"
                }}>
                    <h2 style={{ margin: 0, fontSize: "2rem" }}>🏆 Grand Total: {profileData.grandTotalPoints || 0} Points</h2>
                </div>

                <div style={{ textAlign: 'center', marginTop: '40px', marginBottom: "50px" }}>
                    <Link to="/dashboard" className="dashboard-btn" style={{ padding: "12px 40px", fontSize: "1.2rem", fontWeight: "bold" }}>
                        Done
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AcademicPerformance;
