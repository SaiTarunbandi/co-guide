import React from "react";
import "../styles/ResumeTemplate2.css";
import { useNavigate } from "react-router-dom";




const ResumeTemplate2 = ({ resume, onBack }) => {
    // Helper to format comma-separated strings into array
    const navigate = useNavigate();
    const ensureUrl = (url) => {
        if (!url) return "#";
        return url.startsWith("http") ? url : `https://${url}`;
    };
    const formatList = (text) => {
        if (!text) return null;
        return text.split(',').map((item, index) => (
            <div key={index} style={{ marginBottom: "2px", display: "flex", alignItems: "flex-start" }}>
                <span style={{ marginRight: "8px" }}>•</span>
                <span>{item.trim()}</span>
            </div>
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
            <div className="resume2-container">

                {/* LEFT SIDEBAR */}
                <div className="sidebar">

                    <div className="profile-section">
                        {resume?.photo && (
                            <div className="photo-container">
                                <img src={resume.photo} alt="profile" className="profile-img" />
                                {resume?.grandTotalPoints !== undefined && (
                                    <div className="points-badge">
                                        {resume.grandTotalPoints} pts
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="sidebar-block">
                        <h3>CONTACT</h3>

                        {resume?.phone && <p>📞 {resume.phone}</p>}
                        {resume?.email && <p>📧 {resume.email}</p>}
                        {resume?.address && <p>📍 {resume.address}</p>}
                        <p>
                            🔗LinkedIn:<br />
                            <span>
                                <a href={ensureUrl(resume.linkedin)} target="_blank" rel="noreferrer">
                                    {resume.linkedin}
                                </a>
                            </span>
                        </p>
                        <p>🐙GitHub:<br />
                            <span>
                                <a href={ensureUrl(resume.github)} target="_blank" rel="noreferrer">{resume.github}</a>
                            </span>
                        </p>
                    </div>

                    {resume?.interests && (
                        <div className="sidebar-block">
                            <h3>INTERESTS</h3>
                            <ul>
                                {formatList(resume.interests)}
                            </ul>
                        </div>
                    )}

                    {resume?.languages && (
                        <div className="sidebar-block">
                            <h3>LANGUAGES</h3>
                            <ul>
                                {formatList(resume.languages)}
                            </ul>
                        </div>
                    )}
                    {resume?.sskills && (
                        <div className="sidebar-block">
                            <h3>SOFT SKILLS</h3>
                            <ul>
                                {formatList(resume.sskills)}
                            </ul>
                        </div>
                    )}

                    {resume?.certifications && (
                        <div className="sidebar-block">
                            <h3>CERTIFICATIONS</h3>
                            <ul>
                                {formatList(resume.certifications)}
                            </ul>
                        </div>
                    )}

                </div>

                {/* RIGHT CONTENT */}
                <div className="main-content">

                    {/* HEADER */}
                    <div className="header">
                        <h1>
                            {resume?.firstName} <span>{resume?.lastName}</span>
                        </h1>
                        <p className="designation">{resume?.designation}</p>
                    </div>

                    {/* ABOUT */}
                    <section>
                        <h2 className="section-title">About Me</h2>
                        <p>{resume?.summary || resume?.objective}</p>
                    </section>

                    {/* EDUCATION */}
                    {resume?.education && resume.education.length > 0 && (
                        <section>
                            <h2 className="section-title">Education</h2>

                            {resume.education.map((edu, index) => (
                                <div key={index} className="education-item">
                                    <h4>
                                        {edu.level} - [{edu.year}]
                                    </h4>

                                    <p className="inst">{edu.institution}</p>
                                    <p>Score: {edu.percentage}</p>
                                </div>
                            ))}
                        </section>
                    )}

                    {/* SKILLS */}
                    <section>
                        <h2 className="section-title">Skills</h2>

                        <div className="skills">
                            {(resume?.skillsWithPoints || []).map((skill, index) => (
                                <div key={index} className="skill">

                                    <div className="circle">
                                        ✓
                                    </div>

                                    <p>{skill.name}</p>

                                </div>
                            ))}
                        </div>

                    </section>

                    <button className="print-btn no-print" onClick={() => window.print()} style={{ marginTop: "30px" }}>
                        Print / Save as PDF
                    </button>

                </div>
            </div>
        </div>
    );
};

export default ResumeTemplate2;