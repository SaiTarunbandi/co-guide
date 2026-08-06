import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import "../styles/Dashboard.css"; // Reuse dashboard styles for cards
import "../styles/GenerateResume.css"; // Reuse for glass effect

export default function AcademicPerformance() {
    const { profileData } = useContext(UserContext);
    const navigate = useNavigate();

    // Calculate grand total if not explicitly set (fallback)
    const techPoints = profileData.totalTechnicalPoints || 0;
    const softPoints = profileData.totalSoftSkillsPoints || 0;
    // Use saved grandTotal if available, else calc on fly
    const grandTotal = profileData.grandTotalPoints || (techPoints + softPoints);

    return (
        <div className="page">
            <header className="navbar">
                <div className="navbar-left">
                    <span className="brand">Co-Guide</span>
                    <span className="back-link" onClick={() => navigate("/dashboard")}>
                        ← Back to Dashboard
                    </span>
                </div>
                <div className="navbar-right">Academic Performance</div>
            </header>

            <div className="container" style={{ marginTop: "50px", maxWidth: "900px" }}>
                <h2 className="title" style={{ textAlign: "center", textDecoration: "underline", color: "white", textShadow: "1px 1px 2px black" }}>
                    Progress Tracking
                </h2>

                <p style={{ textAlign: "center", color: "#f0f0f0", fontSize: "1.1rem", marginBottom: "40px" }}>
                    Detailed view of your calculated skill points.
                </p>

                <div className="dashboard-grid">
                    {/* Technical Skills Card */}
                    <div className="dashboard-card" style={{ borderTop: "4px solid #007bff", textAlign: "left" }}>
                        <h3 style={{ textAlign: "center" }}>🛠️ Technical Skills</h3>
                        <div style={{ fontSize: "2.5rem", fontWeight: "bold", margin: "15px 0", color: "#007bff", textAlign: "center" }}>
                            {techPoints}
                        </div>
                        <p style={{ color: "#666", textAlign: "center", marginBottom: "15px" }}>Points from verified technical skills</p>

                        {/* Technical Skills Breakdown */}
                        <div style={{ backgroundColor: "rgba(0,123,255,0.1)", padding: "10px", borderRadius: "5px", fontSize: "0.9rem", maxHeight: "150px", overflowY: "auto", color: "red" }}>
                            <strong>Breakdown:</strong>
                            <ul style={{ paddingLeft: "20px", marginTop: "5px", color: "#333" }}>
                                {profileData.skillsWithPoints && profileData.skillsWithPoints.length > 0 ? (
                                    profileData.skillsWithPoints.map((skill, index) => (
                                        <li key={index}>
                                            {skill.name}: <strong>{skill.calculatedPoints || skill.points}</strong>
                                        </li>
                                    ))
                                ) : (
                                    <li>No technical skills added yet.</li>
                                )}
                            </ul>
                        </div>
                    </div>

                    {/* Soft Skills Card */}
                    <div className="dashboard-card" style={{ borderTop: "4px solid #ffc107", textAlign: "left" }}>
                        <h3 style={{ textAlign: "center" }}>🤝 Soft Skills</h3>
                        <div style={{ fontSize: "2.5rem", fontWeight: "bold", margin: "15px 0", color: "#ffc107", textAlign: "center" }}>
                            {softPoints}
                        </div>
                        <p style={{ color: "#666", textAlign: "center", marginBottom: "15px" }}>Points from soft skills (1 point each)</p>

                        {/* Soft Skills List */}
                        <div style={{ backgroundColor: "rgba(255,193,7,0.1)", padding: "10px", borderRadius: "5px", fontSize: "0.9rem", maxHeight: "150px", overflowY: "auto", color: "red" }}>
                            <strong>Skills List:</strong>
                            <ul style={{ paddingLeft: "20px", marginTop: "5px", color: "#333" }}>
                                {profileData.sskills ? (
                                    profileData.sskills.split(',').map(s => s.trim()).filter(s => s).map((skill, index) => (
                                        <li key={index}>{skill}</li>
                                    ))
                                ) : (
                                    <li>No soft skills added yet.</li>
                                )}
                            </ul>
                        </div>
                    </div>

                    {/* Grand Total Card */}
                    <center>
                        <div className="dashboard-card" style={{ border: "2px solid #28a745", transform: "scale(1.05)", boxShadow: "0 8px 16px rgba(0,0,0,0.2)" }}>
                            <h3>🏆 Grand Total</h3>
                            <div style={{ fontSize: "3rem", fontWeight: "bold", margin: "15px 0", color: "#28a745" }}>
                                {grandTotal}
                            </div>
                            <p style={{ color: "#28a745", fontWeight: "bold" }}>Total Academic Points</p>
                        </div>
                    </center>
                </div>

                <div style={{ textAlign: 'center', marginTop: '40px' }}>
                    <Link to="/dashboard" className="dashboard-btn" style={{ padding: "12px 30px", fontSize: "1.1rem" }}>
                        Done
                    </Link>
                </div>

            </div>
        </div>
    );
}
