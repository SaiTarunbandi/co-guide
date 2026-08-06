import React from "react";
import "../styles/ResumeTemplate4.css";
import { useNavigate } from "react-router-dom";

const ResumeTemplate4 = ({ data, onBack }) => {
    const navigate = useNavigate();
    const ensureUrl = (url) => {
        if (!url) return "#";
        return url.startsWith("http") ? url : `https://${url}`;
    };
    const formatList = (text) => {
        if (!text) return null;
        const separator = text.includes('\n') ? '\n' : ',';
        return text.split(separator)
            .filter(item => item.trim() !== '')
            .map((item, index) => (
                <li key={index} style={{ marginBottom: "5px" }}>
                    {item.trim().replace(/^[-*•]\s*/, '')}
                </li>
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
            <div className="resume4-container">

                {/* HEADER */}
                <div className="header">

                    <div className="header-info">
                        <h1>{data?.firstName} {data?.lastName}</h1>
                        <p className="designation" style={{ fontWeight: 'bold' }}>{data?.designation}</p>

                        <div className="contact-details">
                            {data?.address && <span>📍{data?.address}</span>}
                            {data?.phone && <span>📞{data?.phone}</span>}
                            {data?.email && <span>📧{data?.email}</span>}
                            {data?.linkedin && (
                                <span>
                                    🔗 <a href={ensureUrl(data.linkedin)} target="_blank" rel="noreferrer">LinkedIn</a>
                                </span>
                            )}
                            {data?.github && (
                                <span>
                                    🐙 <a href={ensureUrl(data.github)} target="_blank" rel="noreferrer">GitHub</a>
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="profile">
                        {data?.photo && (
                            <div className="photo-container">
                                <img src={data.photo} alt="profile" />
                                {data?.grandTotalPoints !== undefined && (
                                    <div className="points-badge">
                                        {data.grandTotalPoints} pts
                                    </div>
                                )}
                            </div>
                        )}
                    </div>



                </div>

                {/* PROFESSIONAL SUMMARY */}
                {data?.summary && (
                    <div className="section">
                        <h3 className="section-title">PROFESSIONAL SUMMARY</h3>
                        <p style={{ whiteSpace: "pre-wrap" }}>{data.summary}</p>
                    </div>
                )}

                {/* SKILLS */}
                {data?.skillsWithPoints && data.skillsWithPoints.length > 0 && (
                    <div className="section">
                        <h3 className="section-title">SKILLS</h3>

                        <div className="skills-grid">
                            {data.skillsWithPoints.map((skill, index) => (
                                <li key={index} style={{ listStyle: "none" }}>• {skill.name}</li>
                            ))}
                        </div>
                    </div>
                )}

                {/* WORK HISTORY */}
                {data?.experience && (
                    <div className="section">
                        <h3 className="section-title">WORK HISTORY</h3>

                        <ul className="job" style={{ paddingLeft: "15px" }}>
                            {formatList(data.experience)}
                        </ul>
                    </div>
                )}

                {/* PROJECTS */}
                {data?.projects && (
                    <div className="section">
                        <h3 className="section-title">PROJECTS</h3>

                        <ul className="job" style={{ paddingLeft: "15px" }}>
                            {formatList(data.projects)}
                        </ul>
                    </div>
                )}

                {/* EDUCATION */}
                {data?.education && data.education.length > 0 && (
                    <div className="section">
                        <h3 className="section-title">EDUCATION</h3>

                        {data.education.map((edu, index) => (
                            <div key={index} style={{ marginTop: "10px" }}>
                                <p style={{ margin: "0 0 4px 0" }}>
                                    <strong>{edu.institution}</strong>, {edu.year}
                                </p>
                                <p style={{ margin: "0" }}>
                                    {edu.level} {edu.percentage ? `(${edu.percentage})` : ''}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

                {/* CERTIFICATIONS */}
                {data?.certifications && (
                    <div className="section">
                        <h3 className="section-title">CERTIFICATIONS</h3>

                        <ul style={{ paddingLeft: "15px" }}>
                            {formatList(data.certifications)}
                        </ul>
                    </div>
                )}

                {/* ACHIEVEMENTS */}
                {data?.achievements && (
                    <div className="section">
                        <h3 className="section-title">ACHIEVEMENTS</h3>

                        <ul style={{ paddingLeft: "15px" }}>
                            {formatList(data.achievements)}
                        </ul>
                    </div>
                )}

                {/* LANGUAGES */}
                {data?.languages && (
                    <div className="section">
                        <h3 className="section-title">LANGUAGES</h3>

                        <ul style={{ paddingLeft: "15px" }}>
                            {formatList(data.languages)}
                        </ul>
                    </div>
                )}

                {/* INTERESTS */}
                {data?.interests && (
                    <div className="section">
                        <h3 className="section-title">INTERESTS</h3>

                        <ul style={{ paddingLeft: "15px" }}>
                            {formatList(data.interests)}
                        </ul>
                    </div>
                )}

                <button className="print-btn no-print" onClick={() => window.print()} style={{ marginTop: "30px", padding: "10px 20px", background: "#4CAF50", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
                    Print / Save as PDF
                </button>

            </div>
        </div>
    );
};

export default ResumeTemplate4;