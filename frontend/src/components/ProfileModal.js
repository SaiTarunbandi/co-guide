import React from "react";
import "../styles/ProfileModal.css";

const ProfileModal = ({ user, onClose }) => {
    console.log("ProfileModal: Received User Prop:", user);
    if (!user) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>User Profile</h2>
                    <button className="close-btn" onClick={onClose}>
                        &times;
                    </button>
                </div>
                <div className="modal-body">
                    <div className="profile-section">
                        {user.photo ? (
                            <img
                                src={user.photo}
                                alt={`${user.firstName} Profile`}
                                className="profile-avatar"
                                style={{ objectFit: "cover" }}
                            />
                        ) : (
                            <div className="profile-avatar">
                                {user.firstName ? user.firstName.charAt(0).toUpperCase() : "U"}
                            </div>
                        )}
                        <h3>{user.firstName} {user.lastName}</h3>
                        <p className="email-text">{user.email}</p>
                    </div>

                    <div className="details-grid">
                        {user.phone && (
                            <div className="detail-item">
                                <strong>Phone:</strong> {user.phone}
                            </div>
                        )}
                        {user.education && (
                            <div className="detail-item full-width">
                                <strong>Education:</strong>
                                <div style={{ marginTop: "10px" }}>
                                    {Array.isArray(user.education) ? (
                                        user.education.map((edu, index) => (
                                            <div key={index} style={{
                                                backgroundColor: "rgba(0,0,0,0.05)",
                                                padding: "10px",
                                                borderRadius: "5px",
                                                marginBottom: "8px",
                                                fontSize: "0.95rem"
                                            }}>
                                                <div style={{ display: "flex", justifyContent: "space-between" }}>
                                                    <strong>{edu.level}</strong>
                                                    <span>{edu.year}</span>
                                                </div>
                                                <div style={{ color: "#555" }}>{edu.institution}</div>
                                                <div style={{ color: "#28a745", fontWeight: "bold" }}>Score: {edu.percentage}</div>
                                            </div>
                                        ))
                                    ) : (
                                        <p>{user.education}</p>
                                    )}
                                </div>
                            </div>
                        )}
                        {user.address && (
                            <div className="detail-item">
                                <strong>Address:</strong> {user.address}
                            </div>
                        )}
                        {user.summary && (
                            <div className="detail-item full-width">
                                <strong>Professional Summary:</strong>
                                <p>{user.summary}</p>
                            </div>
                        )}
                        {user.grandTotalPoints !== undefined && (
                            <div className="detail-item full-width" style={{ textAlign: "center", background: "rgba(40,167,69,0.1)", border: "1px solid #28a745" }}>
                                <strong style={{ color: "#28a745", fontSize: "1.2rem" }}>🏆 Academic Points: {user.grandTotalPoints}</strong>
                            </div>
                        )}
                        {user.skillsWithPoints && user.skillsWithPoints.length > 0 ? (
                            <div className="detail-item full-width">
                                <strong>Technical Skills:</strong>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "10px" }}>
                                    {user.skillsWithPoints.map((skill, index) => (
                                        <div key={index} style={{
                                            background: "rgba(0,0,0,0.05)",
                                            padding: "5px 10px",
                                            borderRadius: "20px",
                                            fontSize: "0.85rem",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "5px",
                                            border: "1px solid rgba(0,0,0,0.1)"
                                        }}>
                                            <span>{skill.name}</span>
                                            <strong style={{ color: "#28a745" }}>{skill.calculatedPoints || skill.points} pts</strong>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            (user.tskills || user.skills) && (
                                <div className="detail-item full-width">
                                    <strong>Skills:</strong>
                                    <p>{user.tskills || user.skills}</p>
                                </div>
                            )
                        )}
                        {user.sskills && (
                            <div className="detail-item full-width">
                                <strong>Soft Skills:</strong>
                                <p>{user.sskills}</p>
                            </div>
                        )}
                        {user.experience && (
                            <div className="detail-item full-width">
                                <strong>Experience:</strong>
                                <p>{user.experience}</p>
                            </div>
                        )}
                        {user.projects && (
                            <div className="detail-item full-width">
                                <strong>Projects:</strong>
                                <p>{user.projects}</p>
                            </div>
                        )}
                    </div>
                </div>
                <div className="modal-footer">
                    <button className="close-modal-btn" onClick={onClose}>Close</button>
                </div>
            </div>
        </div>
    );
};

export default ProfileModal;
