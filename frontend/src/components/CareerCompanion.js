import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import "../styles/GenerateResume.css";

export const CAREERS = [
    {
        id: "technical",
        title: "Technical",
        description: "Software, IT, Development, Engineering roles",
        roles: [
            "Frontend Developer",
            "Backend Developer",
            "Full Stack Developer",
            "Data Scientist",
            "AI / ML Engineer",
            "Cloud Engineer",
            "DevOps Engineer",
            "Cybersecurity Analyst"
        ],
        keywords: ["react", "java", "python", "api", "sql", "node", "aws", "coding", "developer"]
    },
    {
        id: "marketing",
        title: "Marketing & Growth",
        description: "Digital marketing, SEO, content & branding roles",
        roles: [
            "Digital Marketer",
            "SEO Analyst",
            "Content Writer",
            "Brand Strategist",
            "Social Media Manager"
        ],
        keywords: ["marketing", "seo", "content", "branding", "social media", "sales"]
    },
    {
        id: "business",
        title: "Business & Management",
        description: "HR, Operations, Strategy & Management roles",
        roles: [
            "Product Manager",
            "Business Analyst",
            "HR Executive",
            "Operations Manager",
            "Consultant"
        ],
        keywords: ["management", "planning", "operations", "strategy", "hr", "business", "admin"]
    },
    {
        id: "design",
        title: "Design & Creative",
        description: "UI/UX, Graphic Design & Creative roles",
        roles: [
            "UI Designer",
            "UX Designer",
            "Graphic Designer",
            "Video Editor",
            "Product Designer"
        ],
        keywords: ["design", "figma", "ui", "ux", "creative"]
    },
    {
        id: "finance",
        title: "Finance & Analytics",
        description: "Accounting, Risk & Financial analysis roles",
        roles: [
            "Financial Analyst",
            "Risk Analyst",
            "Accountant",
            "Business Intelligence Analyst"
        ],
        keywords: ["finance", "accounting", "analytics", "excel"]
    },
    {
        id: "education",
        title: "Education & Training",
        description: "Teaching, Research & Training roles",
        roles: [
            "Lecturer",
            "Corporate Trainer",
            "Instructional Designer",
            "Researcher"
        ],
        keywords: ["teaching", "training", "education"]
    },
    {
        id: "other",
        title: "Other & Emerging",
        description: "Freelance, Startups & Career Coaching roles",
        roles: [
            "Entrepreneur",
            "Freelancer",
            "Technical Writer",
            "Career Coach"
        ],
        keywords: ["freelance", "startup", "consulting"]
    }
];

export default function CareerCompanion() {
    const { profileData, setProfileData, setResumeData } = useContext(UserContext);
    const [suggestedCareer, setSuggestedCareer] = useState(null);
    const [selectedCareer, setSelectedCareer] = useState("");
    const [selectedRole, setSelectedRole] = useState("");
    const navigate = useNavigate();

    // 🔍 Auto-detect career based on skills
    useEffect(() => {
        const skillsText = `${profileData?.tskills || ""} ${profileData?.sskills || ""}`.toLowerCase();

        let detected = CAREERS.find(career =>
            career.keywords.some(keyword => skillsText.includes(keyword))
        );

        if (detected) {
            setSuggestedCareer(detected);
            setSelectedCareer(detected.id);
        } else {
            const other = CAREERS.find(c => c.id === "other");
            setSuggestedCareer(other);
            setSelectedCareer("other");
        }
    }, [profileData]);

    const handleContinue = () => {
        if (!selectedRole) {
            alert("Please select a specific role to continue!");
            return;
        }

        const updateFn = prev => ({
            ...prev,
            careerPath: selectedCareer,
            designation: selectedRole
        });

        setProfileData(updateFn);
        setResumeData(updateFn);
        navigate("/generate-resume");
    };

    const currentCareer = CAREERS.find(c => c.id === selectedCareer);

    return (
        <div className="page">
            <header className="navbar">
                <div className="navbar-left">
                    <span className="brand">Co-Guide</span>
                    <span className="back-link" onClick={() => navigate("/dashboard")}>
                        ← Back to Dashboard
                    </span>
                </div>
                <div className="navbar-right">Career Companion</div>
            </header>
            <div className="container glass-form" style={{ marginTop: "40px", maxWidth: "900px" }}>
                <h2 className="title" style={{ textAlign: "center" }}>
                    Choose Your Career Companion 🚀
                </h2>

                {suggestedCareer && (
                    <p style={{ textAlign: "center", color: "white", fontSize: "18px", marginBottom: "30px" }}>
                        Based on your skills, we suggest:
                        <strong style={{ marginLeft: "8px", color: "#4CAF50", textDecoration: "underline" }}>
                            {suggestedCareer.title}
                        </strong>
                    </p>
                )}

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "15px" }}>
                    {CAREERS.map(career => (
                        <div
                            key={career.id}
                            onClick={() => {
                                setSelectedCareer(career.id);
                                setSelectedRole(""); // Reset role on category change
                            }}
                            style={{
                                cursor: "pointer",
                                padding: "15px",
                                borderRadius: "12px",
                                background: selectedCareer === career.id ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.4)",
                                color: "#000",
                                border: selectedCareer === career.id ? "2px solid #4CAF50" : "1px solid rgba(255,255,255,0.3)",
                                transition: "all 0.3s ease",
                                textAlign: "center"
                            }}
                        >
                            <h4 style={{ margin: 0 }}>{career.title}</h4>
                        </div>
                    ))}
                </div>

                {currentCareer && (
                    <div style={{ marginTop: "30px", padding: "25px", background: "rgba(255,255,255,0.1)", borderRadius: "15px", border: "1px solid rgba(255,255,255,0.2)" }}>
                        <h3 style={{ color: "white", marginBottom: "15px", textAlign: "center" }}> Select Your Target Role in {currentCareer.title}</h3>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "10px" }}>
                            {currentCareer.roles.map(role => (
                                <button
                                    key={role}
                                    onClick={() => setSelectedRole(role)}
                                    style={{
                                        padding: "10px",
                                        borderRadius: "8px",
                                        border: selectedRole === role ? "2px solid #4CAF50" : "1px solid #ccc",
                                        background: selectedRole === role ? "#4CAF50" : "white",
                                        color: selectedRole === role ? "white" : "black",
                                        cursor: "pointer",
                                        fontWeight: "500",
                                        transition: "0.2s"
                                    }}
                                >
                                    {role}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <div style={{ textAlign: "center", marginTop: "40px" }}>
                    <button
                        className="submit-btn"
                        onClick={handleContinue}
                        disabled={!selectedRole}
                        style={{
                            opacity: selectedRole ? 1 : 0.5,
                            padding: "12px 50px",
                            fontSize: "18px"
                        }}
                    >
                        Continue as {selectedRole || "..."}
                    </button>
                </div>
            </div>
        </div>
    );
}
