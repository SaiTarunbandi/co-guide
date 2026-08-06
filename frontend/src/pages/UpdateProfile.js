
// import React, { useContext, useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { UserContext } from "../context/UserContext";
// import "../styles/GenerateResume.css"; // Use the same CSS for glass styling
// import "../App.css";

// export default function UpdateProfile() {
//   const { user, setUser, profileData, setProfileData } = useContext(UserContext);
//   const navigate = useNavigate();
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [availableSkills, setAvailableSkills] = useState([]);
//   const [calculatedPoints, setCalculatedPoints] = useState(0);
//   const [matchedSkills, setMatchedSkills] = useState([]);
//   const [calculatedSoftPoints, setCalculatedSoftPoints] = useState(0);
//   const [matchedSoftSkills, setMatchedSoftSkills] = useState([]);

//   // Local state for the form
//   const [formData, setFormData] = useState({
//     firstName: "",
//     middleName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//     designation: "",
//     education: "",
//     sskills: "",
//     tskills: "",
//     experience: "",
//     projects: "",
//     address: "",
//     summary: "",
//     certifications: "",
//     achievements: "",
//     languages: "",
//     linkedin: "",
//     github: "",
//     photo: "",
//     ...profileData
//   });

//   // Sync basic info from logged-in user if available and profile is empty
//   useEffect(() => {
//     if (profileData && profileData.email) {
//       setFormData(profileData);
//     } else if (user && user.email) {
//       setFormData(prev => ({
//         ...prev,
//         firstName: user.firstName || prev.firstName,
//         lastName: user.lastName || prev.lastName,
//         email: user.email || prev.email,
//         phone: user.phone || prev.phone,
//       }));
//     }
//   }, [user, profileData]);

//   // Fetch available skills from backend
//   useEffect(() => {
//     const fetchSkills = async () => {
//       try {
//         const res = await axios.get("/api/skills");
//         setAvailableSkills(res.data.skills || []);
//       } catch (err) {
//         console.error("Error fetching skills:", err);
//       }
//     };
//     fetchSkills();
//   }, []);

//   // Calculate points when technical skills change
//   useEffect(() => {
//     if (formData.tskills && availableSkills.length > 0) {
//       const userSkills = formData.tskills.split(',').map(s => s.trim()).filter(s => s);
//       let points = 0;
//       const matched = [];

//       userSkills.forEach(userSkill => {
//         const skill = availableSkills.find(s =>
//           s.name.toLowerCase() === userSkill.toLowerCase()
//         );
//         if (skill) {
//           points += skill.points;
//           matched.push({ name: skill.name, points: skill.points });
//         } else {
//           // New Logic: Unmatched skills get 1 point
//           points += 1;
//           matched.push({ name: userSkill, points: 1 });
//         }
//       });

//       setCalculatedPoints(points);
//       setMatchedSkills(matched);
//     } else {
//       setCalculatedPoints(0);
//       setMatchedSkills([]);
//     }
//   }, [formData.tskills, availableSkills]);

//   // Calculate SOFT SKILLS Points (1 point each) - Simple Count
//   useEffect(() => {
//     if (formData.sskills) {
//       const userSSkills = formData.sskills.split(',').map(s => s.trim()).filter(s => s);
//       const points = userSSkills.length; // 1 point per skill

//       setCalculatedSoftPoints(points);
//       // We don't need matchedSoftSkills for display anymore, but keeping names might be useful if we want to list them back (optional)
//       setMatchedSoftSkills(userSSkills.map(name => ({ name, points: 1 })));
//     } else {
//       setCalculatedSoftPoints(0);
//       setMatchedSoftSkills([]);
//     }
//   }, [formData.sskills]); // depend only on sskills input, not availableSkills

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setFormData((prev) => ({ ...prev, photo: reader.result }));
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setMessage("");

//     // 2. Persist to Backend if user is logged in
//     if (user && user.email) {
//       try {
//         const res = await axios.put("/api/auth/update", {
//           email: user.email,
//           ...formData
//         });

//         // Update user context with returned data
//         setUser(res.data.user);

//         // Update profile data with skills and points from response
//         const updatedProfileData = {
//           ...formData,
//           skillsWithPoints: res.data.skillsWithPoints || [],
//           totalTechnicalPoints: res.data.totalTechnicalPoints || 0,
//           totalSoftSkillsPoints: res.data.totalSoftSkillsPoints || 0,
//           grandTotalPoints: res.data.grandTotalPoints || 0
//         };

//         // 1. Update Context (so Generate Resume gets it)
//         setProfileData(updatedProfileData);

//         console.log("Profile updated with points:", res.data.totalTechnicalPoints);
//         setMessage("✅ Profile saved and synced successfully!");
//       } catch (err) {
//         console.error("Profile sync error:", err);
//         setMessage("⚠️ Context updated, but failed to sync with server.");
//       }
//     } else {
//       // If not logged in, just update context
//       setProfileData(formData);
//       setMessage("✅ Profile updated in current session!");
//     }

//     setLoading(false);

//     // Redirect after a short delay
//     setTimeout(() => {
//       navigate("/generate-resume");
//     }, 1500);
//   };

//   const fieldLabels = {
//     firstName: "First Name",
//     lastName: "Last Name",
//     email: "Email Address",
//     phone: "Phone Number",
//     designation: "Professional Title / Designation",
//     education: "Education Details",
//     sskills: "Soft Skills",
//     tskills: "Technical Skills",
//     experience: "Work Experience",
//     projects: "Projects",
//     address: "Address",
//     summary: "Professional Summary",
//     certifications: "Certifications",
//     achievements: "Achievements",
//     languages: "Languages",
//     linkedin: "LinkedIn Profile",
//     github: "GitHub Profile",
//     photo: "Profile Photo URL"
//   };

//   return (
//     <div className="page">
//       <header className="navbar">
//         <div className="navbar-left">
//           <span className="brand">Co-Guide</span>
//           <span className="back-link" onClick={() => navigate("/dashboard")}>
//             ← Back to Dashboard
//           </span>
//         </div>
//         <div className="navbar-right">Profile Settings</div>
//       </header>

//       <div className="container glass-form" style={{ marginTop: "40px", width: "800px", maxWidth: "95%" }}>
//         <h2 className="title" style={{ textAlign: "center", textDecoration: "underline" }}>
//           Update Your Professional Profile
//         </h2>
//         <p style={{ textAlign: "center", marginBottom: "30px", color: "white", opacity: 0.9 }}>
//           This information will be used to auto-fill your resume.
//         </p>

//         {message && (
//           <div style={{
//             padding: "10px",
//             marginBottom: "20px",
//             borderRadius: "4px",
//             backgroundColor: message.startsWith("✅") ? "rgba(212, 237, 218, 0.9)" : "rgba(255, 243, 205, 0.9)",
//             color: message.startsWith("✅") ? "#155724" : "#856404",
//             textAlign: "center",
//             fontWeight: "bold"
//           }}>
//             {message}
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
//             {["firstName", "lastName", "email", "phone", "designation", "address"].map((key) => (
//               <div key={key} style={{ gridColumn: (key === "address" || key === "designation") ? "span 2" : "auto" }}>
//                 <label className="login-label" style={{ color: "white", fontWeight: "bold", display: "block", marginBottom: "5px" }}>
//                   {fieldLabels[key]}
//                 </label>
//                 <input
//                   type={key === "email" ? "email" : "text"}
//                   name={key}
//                   value={formData[key] || ""}
//                   onChange={handleChange}
//                   className="form-control"
//                   placeholder={`Enter ${fieldLabels[key]}`}
//                   style={{ backgroundColor: "rgba(255,255,255,0.9)" }}
//                 />
//               </div>
//             ))}
//           </div>

//           <hr style={{ margin: "30px 0", borderColor: "rgba(255,255,255,0.3)" }} />

//           {["summary", "education", "sskills", "tskills", "experience", "projects", "certifications", "achievements", "languages"].map((key) => (
//             <div key={key} style={{ marginBottom: "20px" }}>
//               <label className="login-label" style={{ color: "white", fontWeight: "bold", display: "block", marginBottom: "5px" }}>
//                 {fieldLabels[key]}
//               </label>
//               <textarea
//                 name={key}
//                 value={formData[key] || ""}
//                 onChange={handleChange}
//                 className="form-control"
//                 style={{ minHeight: "100px", backgroundColor: "rgba(255,255,255,0.9)" }}
//                 placeholder={`Enter your ${fieldLabels[key].toLowerCase()}`}
//               />

//               {key === "sskills" && (
//                 <div style={{ marginTop: "15px" }}>
//                   <label className="login-label" style={{ color: "white", fontWeight: "bold", display: "block", marginBottom: "5px" }}>
//                     ✅ Soft Skills Points (1 Point Each)
//                   </label>
//                   <textarea
//                     readOnly
//                     className="form-control"
//                     style={{
//                       backgroundColor: "rgba(255,255,255,0.9)",
//                       minHeight: "60px",
//                       color: "#333",
//                       fontWeight: "500"
//                     }}
//                     value={`Total Soft Skills Points: ${calculatedSoftPoints} (1 point per skill)\nSkills: ${matchedSoftSkills.map(s => s.name).join(', ')}`}
//                   />
//                 </div>
//               )}

//               {key === "tskills" && (
//                 <div style={{ marginTop: "15px", display: 'grid', gap: '15px' }}>
//                   <div>
//                     <label className="login-label" style={{ color: "white", fontWeight: "bold", display: "block", marginBottom: "5px" }}>
//                       ✅ Technical Skills Points
//                     </label>
//                     <textarea
//                       readOnly
//                       className="form-control"
//                       style={{
//                         backgroundColor: "rgba(255,255,255,0.9)",
//                         minHeight: "80px",
//                         color: "#333",
//                         fontWeight: "500"
//                       }}
//                       value={`Total Technical Points: ${calculatedPoints}\nBreakdown: ${matchedSkills.map(s => `${s.name} (${s.points})`).join(', ')}`}
//                     />
//                   </div>

//                   <div>
//                     <label className="login-label" style={{ color: "white", fontWeight: "bold", display: "block", marginBottom: "5px", fontSize: "16px", textDecoration: "underline" }}>
//                       🏆 Grand Total Points
//                     </label>
//                     <input
//                       readOnly
//                       className="form-control"
//                       style={{
//                         backgroundColor: "#d4edda",
//                         color: "#155724",
//                         fontWeight: "bold",
//                         fontSize: "18px",
//                         textAlign: "center"
//                       }}
//                       value={`${calculatedPoints + calculatedSoftPoints} Points`}
//                     />
//                   </div>
//                 </div>
//               )}
//             </div>
//           ))}

//           <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
//             {["linkedin", "github"].map((key) => (
//               <div key={key}>
//                 <label className="login-label" style={{ color: "white", fontWeight: "bold", display: "block", marginBottom: "5px" }}>
//                   {fieldLabels[key]}
//                 </label>
//                 <input
//                   type="text"
//                   name={key}
//                   value={formData[key] || ""}
//                   onChange={handleChange}
//                   className="form-control"
//                   placeholder="https://..."
//                   style={{ backgroundColor: "rgba(255,255,255,0.9)" }}
//                 />
//               </div>
//             ))}

//             <div>
//               <label className="login-label" style={{ color: "white", fontWeight: "bold", display: "block", marginBottom: "5px" }}>
//                 Profile Photo
//               </label>
//               <input
//                 type="file"
//                 name="photo"
//                 accept="image/*"
//                 onChange={handleFileChange}
//                 className="form-control"
//                 style={{ backgroundColor: "rgba(255,255,255,0.9)", padding: "10px" }}
//               />
//               {formData.photo && (
//                 <div style={{ marginTop: "10px", textAlign: 'center' }}>
//                   <img src={formData.photo} alt="Preview" style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "50%", border: "3px solid white" }} />
//                 </div>
//               )}
//             </div>
//           </div>

//           <div style={{ textAlign: "center", marginTop: "40px" }}>
//             <button type="submit" className="submit-btn" disabled={loading} style={{ margin: "0 auto", padding: "12px 40px", fontSize: "18px" }}>
//               {loading ? "Saving..." : "Save Profile & Continue"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>


//   );
// }


import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { UserContext } from "../context/UserContext";
import "../styles/GenerateResume.css";
import "../App.css";

export default function UpdateProfile() {
  const { user, setUser, profileData, setProfileData } = useContext(UserContext);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [availableSkills, setAvailableSkills] = useState([]);
  const [calculatedPoints, setCalculatedPoints] = useState(0);
  const [matchedSkills, setMatchedSkills] = useState([]);
  const [calculatedSoftPoints, setCalculatedSoftPoints] = useState(0);
  const [matchedSoftSkills, setMatchedSoftSkills] = useState([]);

  /* ================= FORM STATE ================= */
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    email: "",
    phone: "",
    designation: "",
    education: [], // ✅ changed to array
    sskills: "",
    tskills: "",
    experience: "",
    projects: "",
    address: "",
    summary: "",
    certifications: "",
    achievements: "",
    languages: "",
    interests: "",
    linkedin: "",
    github: "",
    photo: "",
    ...profileData
  });

  /* ================= SYNC USER DATA ================= */
  useEffect(() => {
    if (profileData && profileData.email) {
      // ✅ Safeguard: If education is a string or null, convert to empty array
      const normalizedProfile = { ...profileData };
      if (typeof normalizedProfile.education === "string" || !normalizedProfile.education) {
        normalizedProfile.education = [];
      }
      setFormData(normalizedProfile);
    } else if (user && user.email) {
      setFormData(prev => ({
        ...prev,
        firstName: user.firstName || prev.firstName,
        lastName: user.lastName || prev.lastName,
        email: user.email || prev.email,
        phone: user.phone || prev.phone,
      }));
    }
  }, [user, profileData]);

  /* ================= FETCH SKILLS ================= */
  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await axios.get("/api/skills");
        setAvailableSkills(res.data.skills || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSkills();
  }, []);

  /* ================= TECH SKILLS POINTS ================= */
  useEffect(() => {
    console.log(`[UpdateProfile Tech] Skills: "${formData.tskills}", Available: ${availableSkills.length}`);
    const userSkills = (formData.tskills || "").split(",").map(s => s.trim()).filter(Boolean);
    let points = 0;
    const matched = [];

    userSkills.forEach(skillName => {
      const found = availableSkills.find(
        s => s.name.toLowerCase() === skillName.toLowerCase()
      );
      if (found) {
        const factor = found.trendFactor || 1;
        const actualPoints = found.points * factor;
        points += actualPoints;
        matched.push({
          name: found.name,
          points: found.points,
          marketDemand: found.marketDemand || "Unknown",
          trendFactor: factor,
          calculatedPoints: actualPoints
        });
      } else {
        // Preview: use 7 points as a reasonable default for unknown skills until AI scores them
        points += 7;
        matched.push({ name: skillName, points: 7, marketDemand: "Analyzing...", calculatedPoints: 7 });
      }
    });

    const finalPoints = Math.round(points * 10) / 10;
    setCalculatedPoints(finalPoints);
    setMatchedSkills(matched);
  }, [formData.tskills, availableSkills]);

  /* ================= SOFT SKILLS POINTS ================= */
  useEffect(() => {
    const soft = (formData.sskills || "").split(",").map(s => s.trim()).filter(Boolean);
    setCalculatedSoftPoints(soft.length);
    setMatchedSoftSkills(soft.map(s => ({ name: s, points: 1 })));
  }, [formData.sskills]);

  /* ================= HANDLERS ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  /* ================= EDUCATION LOGIC ================= */
  const educationOptions = ["10", "12/Diploma", "BTech", "MTech", "MBA"];

  const addEducation = () => {
    setFormData(prev => ({
      ...prev,
      education: [
        ...(Array.isArray(prev.education) ? prev.education : []),
        { level: "", institution: "", year: "", percentage: "" }
      ]
    }));
  };

  const updateEducation = (index, field, value) => {
    const updated = [...formData.education];
    updated[index][field] = value;
    setFormData(prev => ({ ...prev, education: updated }));
  };

  const removeEducation = (index) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (user && user.email) {
      try {
        const res = await axios.put("/api/auth/update", {
          email: user.email,
          ...formData
        });

        setUser(res.data.user);

        const updatedProfileData = {
          ...formData,
          skillsWithPoints: res.data.skillsWithPoints || [],
          totalTechnicalPoints: res.data.totalTechnicalPoints || 0,
          totalSoftSkillsPoints: res.data.totalSoftSkillsPoints || 0,
          grandTotalPoints: res.data.grandTotalPoints || 0
        };

        setProfileData(updatedProfileData);
        setMessage("✅ Profile saved and synced successfully!");
      } catch (err) {
        console.error("Profile sync error:", err);
        setMessage("⚠️ Context updated, but failed to sync with server.");
      }
    } else {
      setProfileData(formData);
      setMessage("✅ Profile updated in current session!");
    }

    setLoading(false);
    setTimeout(() => {
      navigate("/generate-resume");
    }, 1500);
  };

  const fieldLabels = {
    firstName: "First Name",
    lastName: "Last Name",
    email: "Email Address",
    phone: "Phone Number",
    designation: "Professional Title / Designation",
    education: "Education Details",
    sskills: "Soft Skills",
    tskills: "Technical Skills",
    experience: "Work Experience",
    projects: "Projects",
    address: "Address",
    summary: "Professional Summary",
    certifications: "Certifications",
    achievements: "Achievements",
    languages: "Languages",
    interests: "Interests & Hobbies",
    linkedin: "LinkedIn Profile",
    github: "GitHub Profile",
    photo: "Profile Photo URL"
  };

  return (
    <div className="page">
      <header className="navbar">
        <div className="navbar-left">
          <span className="brand">Co-Guide</span>
          <span className="back-link" onClick={() => navigate("/dashboard")}>
            ← Back to Dashboard
          </span>
        </div>
        <div className="navbar-right">Profile Settings</div>
      </header>

      <div className="container glass-form" style={{ marginTop: "40px", width: "800px", maxWidth: "95%" }}>
        <h2 className="title" style={{ textAlign: "center", textDecoration: "underline" }}>
          Update Your Professional Profile
        </h2>
        <p style={{ textAlign: "center", marginBottom: "30px", color: "white", opacity: 0.9 }}>
          This information will be used to auto-fill your resume.
        </p>

        {message && (
          <div style={{
            padding: "10px",
            marginBottom: "20px",
            borderRadius: "4px",
            backgroundColor: message.startsWith("✅") ? "rgba(212, 237, 218, 0.9)" : "rgba(255, 243, 205, 0.9)",
            color: message.startsWith("✅") ? "#155724" : "#856404",
            textAlign: "center",
            fontWeight: "bold"
          }}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* BASIC INFO SECTION */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            {["firstName", "lastName", "email", "phone", "designation", "address"].map((key) => (
              <div key={key} style={{ gridColumn: (key === "address" || key === "designation") ? "span 2" : "auto" }}>
                <label className="login-label" style={{ color: "white", fontWeight: "bold", display: "block", marginBottom: "5px" }}>
                  {fieldLabels[key]}
                </label>
                <input
                  type={key === "email" ? "email" : "text"}
                  name={key}
                  value={formData[key] || ""}
                  onChange={handleChange}
                  className="form-control"
                  placeholder={`Enter ${fieldLabels[key]}`}
                  style={{ backgroundColor: "rgba(255,255,255,0.9)" }}
                />
              </div>
            ))}
          </div>

          <hr style={{ margin: "30px 0", borderColor: "rgba(255,255,255,0.3)" }} />

          {/* LARGE TEXTAREA FIELDS & STRUCTURED EDUCATION SECTION */}
          {["summary", "education", "sskills", "tskills", "experience", "projects", "certifications", "achievements", "languages", "interests"].map((key) => {
            if (key === "education") {
              return (
                <div key={key} style={{ marginBottom: "30px", padding: "20px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.2)", background: "rgba(0,0,0,0.2)" }}>
                  <label className="login-label" style={{ color: "white", fontWeight: "bold", display: "block", marginBottom: "15px", fontSize: "1.2rem", textDecoration: "underline" }}>
                    📚 Education History (Phase-wise)
                  </label>

                  {Array.isArray(formData.education) && formData.education.map((edu, index) => (
                    <div key={index} style={{ marginBottom: "20px", padding: "15px", borderRadius: "8px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.3)" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                        <div>
                          <label style={{ color: "white", fontSize: "12px" }}>Level</label>
                          <select
                            className="form-control"
                            value={edu.level}
                            onChange={e => updateEducation(index, "level", e.target.value)}
                            style={{ backgroundColor: "rgba(255,255,255,0.9)" }}
                          >
                            <option value="">Select Level</option>
                            {educationOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                          </select>
                        </div>
                        <div>
                          <label style={{ color: "white", fontSize: "12px" }}>Institution</label>
                          <input className="form-control" placeholder="School/College" value={edu.institution} onChange={e => updateEducation(index, "institution", e.target.value)} style={{ backgroundColor: "rgba(255,255,255,0.9)" }} />
                        </div>
                        <div>
                          <label style={{ color: "white", fontSize: "12px" }}>Year</label>
                          <input className="form-control" placeholder="Year" value={edu.year} onChange={e => updateEducation(index, "year", e.target.value)} style={{ backgroundColor: "rgba(255,255,255,0.9)" }} />
                        </div>
                        <div>
                          <label style={{ color: "white", fontSize: "12px" }}>Percentage/CGPA</label>
                          <input className="form-control" placeholder="Marks" value={edu.percentage} onChange={e => updateEducation(index, "percentage", e.target.value)} style={{ backgroundColor: "rgba(255,255,255,0.9)" }} />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeEducation(index)}
                        style={{ marginTop: "10px", background: "#ff4d4d", color: "white", border: "none", padding: "5px 15px", borderRadius: "4px", cursor: "pointer", fontSize: "12px" }}
                      >
                        Remove Phase
                      </button>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={addEducation}
                    style={{ background: "#28a745", color: "white", border: "none", padding: "10px 20px", borderRadius: "4px", cursor: "pointer", width: "100%", fontWeight: "bold" }}
                  >
                    + Add Education Phase
                  </button>
                </div>
              );
            }

            return (
              <div key={key} style={{ marginBottom: "20px" }}>
                <label className="login-label" style={{ color: "white", fontWeight: "bold", display: "block", marginBottom: "5px" }}>
                  {fieldLabels[key]}
                </label>
                <textarea
                  name={key}
                  value={formData[key] || ""}
                  onChange={handleChange}
                  className="form-control"
                  style={{ minHeight: "100px", backgroundColor: "rgba(255,255,255,0.9)" }}
                  placeholder={`Enter your ${fieldLabels[key].toLowerCase()}`}
                />
                {key === "tskills" && (
                  <div className="trending-hint" style={{ fontSize: "0.85rem", color: "#ddd", marginTop: "5px", background: "rgba(0,0,0,0.3)", padding: "5px", borderRadius: "4px" }}>
                    💡 <strong>High Value Skills:</strong> {availableSkills.filter(s => s.points >= 10).slice(0, 5).map(s => s.name).join(", ")}
                  </div>
                )}

                {key === "sskills" && (
                  <div style={{ marginTop: "15px" }}>
                    <label className="login-label" style={{ color: "white", fontWeight: "bold", display: "block", marginBottom: "5px" }}>
                      ✅ Soft Skills Points (1 Point Each)
                    </label>
                    <textarea
                      readOnly
                      className="form-control"
                      style={{
                        backgroundColor: "rgba(255,255,255,0.9)",
                        minHeight: "60px",
                        color: "#333",
                        fontWeight: "500"
                      }}
                      value={`Total Soft Skills Points: ${calculatedSoftPoints}\nSkills: ${matchedSoftSkills.map(s => s.name).join(', ')}`}
                    />
                  </div>
                )}

                {key === "tskills" && (
                  <div style={{ marginTop: "15px", display: 'grid', gap: '15px' }}>
                    <div>
                      <label className="login-label" style={{ color: "white", fontWeight: "bold", display: "block", marginBottom: "5px" }}>
                        ✅ Technical Skills Points
                      </label>
                      <textarea
                        readOnly
                        className="form-control"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.9)",
                          minHeight: "80px",
                          color: "#333",
                          fontWeight: "500"
                        }}
                        value={`Total Technical Points: ${calculatedPoints}\nBreakdown: ${matchedSkills.map(s => `${s.name} (${s.marketDemand || 'Medium'}: ${s.points}${s.trendFactor && s.trendFactor !== 1 ? ` x ${s.trendFactor} factor` : ''} = ${s.calculatedPoints})`).join(', ')}`}
                      />
                    </div>
                    <div>
                      <label className="login-label" style={{ color: "white", fontWeight: "bold", display: "block", marginBottom: "5px", fontSize: "16px", textDecoration: "underline" }}>
                        🏆 Grand Total Points
                      </label>
                      <input
                        readOnly
                        className="form-control"
                        style={{ backgroundColor: "#d4edda", color: "#155724", fontWeight: "bold", fontSize: "18px", textAlign: "center" }}
                        value={`${calculatedPoints + calculatedSoftPoints} Points`}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            {["linkedin", "github"].map((key) => (
              <div key={key}>
                <label className="login-label" style={{ color: "white", fontWeight: "bold", display: "block", marginBottom: "5px" }}>
                  {fieldLabels[key]}
                </label>
                <input
                  type="text"
                  name={key}
                  value={formData[key] || ""}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="https://..."
                  style={{ backgroundColor: "rgba(255,255,255,0.9)" }}
                />
              </div>
            ))}

            <div>
              <label className="login-label" style={{ color: "white", fontWeight: "bold", display: "block", marginBottom: "5px" }}>
                Profile Photo
              </label>
              <input
                type="file"
                name="photo"
                accept="image/*"
                onChange={handleFileChange}
                className="form-control"
                style={{ backgroundColor: "rgba(255,255,255,0.9)", padding: "10px" }}
              />
              {formData.photo && (
                <div style={{ marginTop: "10px", textAlign: 'center' }}>
                  <img src={formData.photo} alt="Preview" style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "50%", border: "3px solid white" }} />
                </div>
              )}
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <button type="submit" className="submit-btn" disabled={loading} style={{ margin: "0 auto", padding: "12px 40px", fontSize: "18px" }}>
              {loading ? "Saving..." : "Save Profile & Continue"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
