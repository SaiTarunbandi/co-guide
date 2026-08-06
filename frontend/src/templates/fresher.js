import React from "react";
import "../styles/fresher.css";
import { useNavigate } from "react-router-dom";

const ResumeTemplate3 = ({ resume, onBack }) => {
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
            <div className="resume3">

                {/* LEFT SIDEBAR */}
                <div className="left">

                    <div className="photo">
                        {resume?.photo && <img src={resume.photo} alt="profile" />}
                        {resume?.grandTotalPoints !== undefined && (
                            <div className="points-badge">
                                {resume.grandTotalPoints} pts
                            </div>
                        )}
                    </div>

                    <div className="section">
                        <h3>CONTACT</h3>

                        {resume?.phone && <p>📞Phone:{resume.phone}</p>}
                        {resume?.email && <p>📧Email:{resume.email}</p>}
                        {resume?.address && <p>📍Address:{resume.address}</p>}
                        <p>🔗LinkedIn:<br />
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

                    <div className="section">
                        <h3>TECHNICAL SKILLS</h3>

                        <ul>
                            {(resume?.skillsWithPoints || []).map((skill, i) => (
                                <li key={i}>{skill.name}</li>
                            ))}
                        </ul>
                    </div>
                    {resume?.sskills && (
                        <div className="section">
                            <h3>SOFT SKILLS</h3>

                            <ul>
                                {formatList(resume.sskills)}
                            </ul>
                        </div>
                    )}



                    {resume?.interests && (
                        <div className="section">
                            <h3>INTERESTS</h3>

                            <ul>
                                {formatList(resume.interests)}
                            </ul>
                        </div>
                    )}

                </div>

                {/* RIGHT CONTENT */}
                <div className="right">

                    <div className="header">
                        <h1>{resume?.firstName} {resume?.lastName}</h1>
                        <h2>{resume?.designation}</h2>
                    </div>

                    <div className="section">
                        <h3>PERSONAL PROFILE</h3>
                        <p>{resume?.summary || resume?.objective}</p>
                    </div>

                    {resume?.education && resume.education.length > 0 && (
                        <div className="section">
                            <h3>EDUCATION</h3>

                            <ul>
                                {resume.education.map((edu, i) => (
                                    <li key={i} className="edu-item" style={{ paddingBottom: "5px" }}>
                                        <h4>{edu.year}</h4>
                                        <p>{edu.institution}</p>
                                        <span>{edu.level} {edu.percentage ? `(${edu.percentage})` : ''}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {resume?.projects && (
                        <div className="section">
                            <h3>PROJECTS</h3>

                            <ul className="exp-item" style={{ paddingLeft: "20px" }}>
                                {formatList(resume.projects)}
                            </ul>
                        </div>
                    )}

                    {resume?.certifications && (
                        <div className="section">
                            <h3>CERTIFICATIONS</h3>

                            <ul className="exp-item" style={{ paddingLeft: "20px" }}>
                                {formatList(resume.certifications)}
                            </ul>
                        </div>
                    )}

                    {resume?.achievements && (
                        <div className="section">
                            <h3>ACHIEVEMENTS</h3>

                            <ul className="exp-item" style={{ paddingLeft: "20px" }}>
                                {formatList(resume.achievements)}
                            </ul>
                        </div>
                    )}

                    {resume?.languages && (
                        <div className="section">
                            <h3>LANGUAGES</h3>

                            <ul>
                                {formatList(resume.languages)}
                            </ul>
                        </div>
                    )}

                    <button className="print-btn no-print" onClick={() => window.print()}>
                        Print / Save as PDF
                    </button>

                </div>

            </div>
        </div>
    );
};

export default ResumeTemplate3;