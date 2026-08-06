import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/GenerateResume.css";
import "../styles/Dashboard.css";
import ResumeTemplate from "./ResumeTemplate";
import FresherTemplate from "./fresher";
import ResumeTemplate2 from "./ResumeTemplate2";
import ResumeTemplate4 from "./ResumeTemplate4";
import ChronologicalTemplate from "./chronTemplate";
import { UserContext } from "../context/UserContext";

function GenerateResume() {
  const { profileData, resumeData, setResumeData } = useContext(UserContext);
  const [showResume, setShowResume] = useState(false);
  const [showTemplateSelection, setShowTemplateSelection] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [availableSkills, setAvailableSkills] = useState([]);
  const navigate = useNavigate();

  /* ================= FETCH SKILLS ================= */
  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await fetch("/api/skills");
        const data = await response.json();
        setAvailableSkills(data.skills || []);
      } catch (err) {
        console.error("Error fetching skills:", err);
      }
    };
    fetchSkills();
  }, []);

  /* ================= SYNC PROFILE ================= */
  useEffect(() => {
    setResumeData(prev => ({
      ...prev,
      ...profileData,
      education: Array.isArray(profileData.education) ? profileData.education : []
    }));
  }, [profileData, setResumeData]);

  /* ================= POINT CALCULATION ================= */
  useEffect(() => {
    console.log(`[PointsCalc] Technical: "${resumeData.tskills}", Soft: "${resumeData.sskills}", AvailableSkills: ${availableSkills.length}`);
    let techPoints = 0;
    let softPoints = 0;

    const userTSkills = (resumeData.tskills || "").split(',').map(s => s.trim()).filter(Boolean);
    userTSkills.forEach(userSkill => {
      const skill = availableSkills.find(s => s.name.toLowerCase() === userSkill.toLowerCase());
      if (skill) {
        const factor = skill.trendFactor || 1;
        techPoints += skill.points * factor;
        console.log(` - Matched "${userSkill}": base ${skill.points} x ${factor} factor = ${skill.points * factor}`);
      } else {
        techPoints += 1;
        console.log(` - Unmatched "${userSkill}": 1 point (fallback)`);
      }
    });

    const userSSkills = (resumeData.sskills || "").split(',').map(s => s.trim()).filter(Boolean);
    softPoints = userSSkills.length;

    const total = Math.round((techPoints + softPoints) * 10) / 10;
    console.log(`[PointsCalc] Result: ${total}`);

    if (resumeData.grandTotalPoints !== total) {
      setResumeData(prev => ({
        ...prev,
        grandTotalPoints: total,
        totalTechnicalPoints: techPoints,
        totalSoftSkillsPoints: softPoints
      }));
    }
  }, [resumeData.tskills, resumeData.sskills, availableSkills, setResumeData]);

  /* ================= SAVE TO DATABASE ================= */
  const saveProfileToDB = async () => {
    try {
      const response = await fetch("/api/auth/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: resumeData.email,
          firstName: resumeData.firstName,
          lastName: resumeData.lastName,
          designation: resumeData.designation,
          phone: resumeData.phone,
          address: resumeData.address,
          summary: resumeData.summary,
          education: resumeData.education,
          sskills: resumeData.sskills,
          tskills: resumeData.tskills,
          experience: resumeData.experience,
          projects: resumeData.projects,
          certifications: resumeData.certifications,
          achievements: resumeData.achievements,
          languages: resumeData.languages,
          interests: resumeData.interests,
          linkedin: resumeData.linkedin,
          github: resumeData.github,
          photo: resumeData.photo
        }),
      });

      if (response.ok) {
        const result = await response.json();
        setResumeData(prev => ({
          ...prev,
          grandTotalPoints: result.grandTotalPoints,
          totalTechnicalPoints: result.totalTechnicalPoints,
          totalSoftSkillsPoints: result.totalSoftSkillsPoints,
          skillsWithPoints: result.skillsWithPoints
        }));
        return result.user;
      }
    } catch (err) {
      console.error("Failed to save profile", err);
    }
    return null;
  };

  /* ================= EDUCATION HELPERS ================= */
  const educationOptions = ["SSC/CBSE", "12/Diploma", "BTech", "MTech", "MBA"];

  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [
        ...(Array.isArray(prev.education) ? prev.education : []),
        { level: "", institution: "", year: "", percentage: "" }
      ]
    }));
  };

  const updateEducation = (index, field, value) => {
    const updated = [...resumeData.education];
    updated[index][field] = value;
    setResumeData(prev => ({ ...prev, education: updated }));
  };

  const removeEducation = (index) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setResumeData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. First save to Profile
    const updatedUser = await saveProfileToDB();
    if (!updatedUser) {
      alert("Warning: Failed to sync details to your profile. Please check your connection.");
    }

    // 2. Then save to Resume collection
    try {
      // Deep clean function to remove MongoDB internal fields
      const cleanData = (obj) => {
        if (Array.isArray(obj)) return obj.map(cleanData);
        if (obj !== null && typeof obj === 'object') {
          const newObj = {};
          for (const key in obj) {
            if (key !== '_id' && key !== '__v') {
              newObj[key] = cleanData(obj[key]);
            }
          }
          return newObj;
        }
        return obj;
      };

      const finalResumeData = cleanData(resumeData);
      console.log("SENDING CLEANED RESUME DATA:", finalResumeData);

      const response = await fetch("/api/resume/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalResumeData),
      });

      if (response.ok) {
        const result = await response.json();
        console.log("SAVE SUCCESS:", result);
        alert("Resume details saved successfully!");
        setShowTemplateSelection(true);
      } else {
        const errorData = await response.json();
        console.error("DETAILED SAVE ERROR:", errorData);
        alert(`Failed to save resume: ${errorData.error || "Unknown error"}. Check console for details.`);
      }
    } catch (error) {
      console.error(error);
      alert("Server error while saving resume. Please try again later.");
    }
  };

  if (showTemplateSelection) {
    return (
      <div className="page no-scroll">
        <header className="navbar no-print">
          <div className="navbar-left">
            <span className="brand">Co-Guide</span>
            <span className="back-link" onClick={() => navigate("/dashboard")}>
              ← Back to Dashboard
            </span>
          </div>
          <div className="navbar-right">Resume Preview</div>
        </header>
        <div className="dashboard-wrapper">
          <h2 className="dashboard-title">Choose Your Resume Template</h2>
          <div className="dashboard-grid">
            <div className="dashboard-card" onClick={() => { setSelectedTemplate("standard"); setShowTemplateSelection(false); setShowResume(true); }}>
              <h3>📄 Standard Template</h3>
              <p>Professional and clean layout for experienced professionals.</p>
              <button className="dashboard-btn">Select</button>
            </div>

            <div className="dashboard-card" onClick={() => { setSelectedTemplate("chronTemplate"); setShowTemplateSelection(false); setShowResume(true); }}>
              <h3>📄 Chronological Template</h3>
              <p>Professional layout for experienced professionals highlighits the working experience.</p>
              <button className="dashboard-btn">Select</button>
            </div>

            <div className="dashboard-card" onClick={() => { setSelectedTemplate("fresher"); setShowTemplateSelection(false); setShowResume(true); }}>
              <h3>🎓 Fresher Template</h3>
              <p>Specifically designed for students and entry-level candidates.</p>
              <button className="dashboard-btn">Select</button>
            </div>

            <div className="dashboard-card" onClick={() => { setSelectedTemplate("ResumeTemplate2"); setShowTemplateSelection(false); setShowResume(true); }}>
              <h3>✨ Modern Template</h3>
              <p>A sleek, two-column layout with a side sidebar for skills.</p>
              <button className="dashboard-btn">Select</button>
            </div>

            <div className="dashboard-card" onClick={() => { setSelectedTemplate("ResumeTemplate4"); setShowTemplateSelection(false); setShowResume(true); }}>
              <h3>🤖 ATS/User Friendly Template</h3>
              <p>Optimized for Applicant Tracking Systems with a clear structure can be easily understandable.</p>
              <button className="dashboard-btn">Select</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showResume) {
    const handleBack = () => {
      setShowResume(false);
      setShowTemplateSelection(true);
    };

    if (selectedTemplate === "fresher") {
      return <FresherTemplate resume={resumeData} onBack={handleBack} />;
    }
    if (selectedTemplate === "ResumeTemplate2") {
      return <ResumeTemplate2 resume={resumeData} onBack={handleBack} />;
    }
    if (selectedTemplate === "ResumeTemplate4") {
      return <ResumeTemplate4 data={resumeData} onBack={handleBack} />;
    }
    if (selectedTemplate === "chronTemplate") {
      return <ChronologicalTemplate data={resumeData} onBack={handleBack} />;
    }
    return <ResumeTemplate data={resumeData} onBack={handleBack} />;
  }

  return (
    <div className="page">
      <header className="navbar">
        <div className="navbar-left">
          <span className="brand">Co-Guide</span>
          <span className="back-link" onClick={() => navigate("/dashboard")}>
            ← Back to Dashboard
          </span>
        </div>
        <div className="navbar-right">Resume Builder</div>
      </header>

      <div className="container glass-form" style={{ marginTop: "40px", marginBottom: "40px" }}>
        <h2 className="title"><u>Resume Details</u></h2>

        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div>
              <label>First Name</label>
              <input name="firstName" value={resumeData.firstName || ""} onChange={handleChange} className="form-control" required />
            </div>
            <div>
              <label>Last Name</label>
              <input name="lastName" value={resumeData.lastName || ""} onChange={handleChange} className="form-control" required />
            </div>
            <div style={{ gridColumn: "span 2" }}>
              <label>Professional Title / Designation</label>
              <input name="designation" value={resumeData.designation || ""} onChange={handleChange} className="form-control" />
            </div>
            <div>
              <label>Email</label>
              <input type="email" name="email" value={resumeData.email || ""} onChange={handleChange} className="form-control" required />
            </div>
            <div>
              <label>Phone Number</label>
              <input name="phone" value={resumeData.phone || ""} onChange={handleChange} className="form-control" />
            </div>
            <div style={{ gridColumn: "span 2" }}>
              <label>Address</label>
              <input name="address" value={resumeData.address || ""} onChange={handleChange} className="form-control" />
            </div>
          </div>

          <label style={{ marginTop: "20px", display: "block" }}>Professional Summary</label>
          <textarea name="summary" value={resumeData.summary || ""} onChange={handleChange} className="form-control" style={{ minHeight: "100px" }} />

          {/* EDUCATION SECTION */}
          <h3 style={{ marginTop: "30px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>Education History</h3>
          {Array.isArray(resumeData.education) && resumeData.education.map((edu, index) => (
            <div key={index} style={{ background: "rgba(0,0,0,0.05)", padding: "15px", marginBottom: "15px", borderRadius: "8px", border: "1px solid #ddd" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <select className="form-control" value={edu.level} onChange={e => updateEducation(index, "level", e.target.value)} required>
                  <option value="">Select Level</option>
                  {educationOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
                <input className="form-control" placeholder="School / College" value={edu.institution} onChange={e => updateEducation(index, "institution", e.target.value)} required />
                <input className="form-control" placeholder="Year" value={edu.year} onChange={e => updateEducation(index, "year", e.target.value)} required />
                <input className="form-control" placeholder="Marks / CGPA" value={edu.percentage} onChange={e => updateEducation(index, "percentage", e.target.value)} required />
              </div>
              <button type="button" onClick={() => removeEducation(index)} style={{ marginTop: "10px", background: "#f44336", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px" }}>
                Remove Education
              </button>
            </div>
          ))}
          <button type="button" onClick={addEducation} style={{ background: "#4CAF50", color: "white", border: "none", padding: "10px 20px", borderRadius: "4px", cursor: "pointer", marginBottom: "30px" }}>
            + Add Education phase
          </button>

          <label>Soft Skills</label>
          <textarea name="sskills" value={resumeData.sskills || ""} onChange={handleChange} className="form-control" />

          <label>Technical Skills</label>
          <textarea name="tskills" value={resumeData.tskills || ""} onChange={handleChange} className="form-control" placeholder="e.g. React, Node.js, Python" />
          <div className="trending-hint" style={{ fontSize: "0.85rem", color: "#666", marginTop: "5px" }}>
            💡 <strong>High Value Skills:</strong> {availableSkills.filter(s => s.points >= 3).slice(0, 8).map(s => s.name).join(", ")}
          </div>

          <label style={{ marginTop: "20px", display: "block" }}>Academic Points (Auto-calculated)</label>
          <input readOnly value={resumeData.grandTotalPoints || 0} className="form-control" style={{ backgroundColor: "#e9ecef", fontWeight: "bold" }} />

          <label>Experience</label>
          <textarea name="experience" value={resumeData.experience || ""} onChange={handleChange} className="form-control" />

          <label>Projects</label>
          <textarea name="projects" value={resumeData.projects || ""} onChange={handleChange} className="form-control" />

          <label>Certifications</label>
          <textarea name="certifications" value={resumeData.certifications || ""} onChange={handleChange} className="form-control" />

          <label>Achievements</label>
          <textarea name="achievements" value={resumeData.achievements || ""} onChange={handleChange} className="form-control" />

          <label>Interests</label>
          <textarea name="interests" value={resumeData.interests || ""} onChange={handleChange} className="form-control" />

          <label style={{ marginTop: "20px", display: "block" }}>Languages</label>
          <input name="languages" value={resumeData.languages || ""} onChange={handleChange} className="form-control" />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "20px" }}>
            <div>
              <label>LinkedIn Profile</label>
              <input name="linkedin" value={resumeData.linkedin || ""} onChange={handleChange} className="form-control" />
            </div>
            <div>
              <label>GitHub Profile</label>
              <input name="github" value={resumeData.github || ""} onChange={handleChange} className="form-control" />
            </div>
          </div>
          <div>
            <label>Profile Photo</label>
            <input name="photo" value={resumeData.photo || ""} onChange={handleChange} className="form-control" />
          </div>

          <button type="submit" className="submit-btn" style={{ marginTop: "20px" }}>
            Generate & Save Resume
          </button>
        </form>
      </div>
    </div>
  );
}

export default GenerateResume;
