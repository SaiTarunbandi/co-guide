import React from "react";
import "../styles/chronTemplate.css";
import { useNavigate } from "react-router-dom";

const ChronologicalTemplate = ({ data, onBack }) => {
    const navigate = useNavigate();

    const ensureUrl = (url) => {
        if (!url) return "#";
        return url.startsWith("http") ? url : `https://${url}`;
    };

    const formatList = (text) => {
        if (!text) return null;
        return text.split(',').map((item, index) => (
            <li key={index}>{item.trim()}</li>
        ));
    };

    return (
        <div className="page no-scroll">
            <header className="navbar no-print">
                <div className="navbar-left">
                    <span className="brand">Co-Guide</span>
                    <span className="back-link" onClick={() => navigate("/dashboard")}>
                        ← Back to Dashboard
                    </span>
                    <span className="back-link" onClick={onBack} style={{ marginLeft: "20px" }}>
                        ← Back to Selector
                    </span>
                </div>
                <div className="navbar-right">Resume Preview</div>
            </header>

            <div className="resume-container">
                {/* PROFILE PHOTO */}
                {data.photo && (
                    <div className="photo-container">
                        <img src={data.photo} alt="profile" className="profile-photo" />
                        {data?.grandTotalPoints !== undefined && (
                            <div className="points-badge">
                                {data.grandTotalPoints} pts
                            </div>
                        )}
                    </div>
                )}

                {/* NAME + CONTACT */}
                <div className="header">
                    <h1>{data.firstName} {data.lastName}</h1>
                    <h6>{data.designation}</h6>
                    <div className="contact-info">
                        <span>📧 {data.email}</span>
                        <span>|</span>
                        <span>📞 {data.phone}</span>
                        <span>|</span>
                        <span>📍 {data.address}</span>
                    </div>
                    <div className="social-links">
                        {data.linkedin && (
                            <span>🔗 <a href={ensureUrl(data.linkedin)} target="_blank" rel="noreferrer">LinkedIn</a></span>
                        )}
                        {data.github && (
                            <span>🐙 <a href={ensureUrl(data.github)} target="_blank" rel="noreferrer">GitHub</a></span>
                        )}
                    </div>
                </div>

                {/* PROFESSIONAL SUMMARY */}
                {data.summary && (
                    <div className="section">
                        <div className="section-title">PROFESSIONAL SUMMARY</div>
                        <p style={{ whiteSpace: "pre-wrap" }}>{data.summary}</p>
                    </div>
                )}

                {/* WORK HISTORY */}
                {data.experience && (
                    <div className="section">
                        <div className="section-title">WORK HISTORY</div>
                        <div className="job">
                            <div className="job-content">
                                <p style={{ whiteSpace: "pre-wrap" }}>{data.experience}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* SKILLS */}
                <div className="section">
                    <div className="section-title">SKILLS</div>
                    <div className="skills-grid">
                        <div className="skills-column">
                            <strong>Technical Skills:</strong>
                            <ul>{formatList(data.tskills)}</ul>
                        </div>
                        <div className="skills-column">
                            <strong>Soft Skills:</strong>
                            <ul>{formatList(data.sskills)}</ul>
                        </div>
                    </div>
                </div>

                {/* EDUCATION */}
                {data.education && data.education.length > 0 && (
                    <div className="section">
                        <div className="section-title">EDUCATION</div>
                        {data.education.map((edu, i) => (
                            <div key={i} className="education-item">
                                <p><b>{edu.level}</b> - {edu.institution} ({edu.year})</p>
                                <p>Score: {edu.percentage}</p>
                            </div>
                        ))}
                    </div>
                )}

                {/* CERTIFICATIONS */}
                {data.certifications && (
                    <div className="section">
                        <div className="section-title">CERTIFICATIONS</div>
                        <ul>{formatList(data.certifications)}</ul>
                    </div>
                )}

                {/* PROJECTS */}
                {data.projects && (
                    <div className="section">
                        <div className="section-title">PROJECTS</div>
                        <p style={{ whiteSpace: "pre-wrap" }}>{data.projects}</p>
                    </div>
                )}

                <button className="print-btn no-print" onClick={() => window.print()} style={{ marginTop: "30px", padding: "10px 20px", background: "#e2a39b", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", display: "block", margin: "30px auto 0" }}>
                    Print / Save as PDF
                </button>
            </div>
        </div >
    );
};

export default ChronologicalTemplate;
