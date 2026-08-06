// // import { useNavigate } from "react-router-dom";
// // import "../styles/ResumeTemplate.css";

// // function ResumeTemplate({ data }) {
// //   const navigate = useNavigate();
// //   // Helper to format comma-separated strings into multiple lines
// //   const formatList = (text) => {
// //     if (!text) return null;
// //     return text.split(',').map((item, index) => (
// //       <div key={index} className="list-item">
// //         {item.trim()}
// //       </div>
// //     ));
// //   };

// //   // Helper to ensure URL has protocol
// //   const ensureUrl = (url) => {
// //     if (!url) return "#";
// //     return url.startsWith("http") ? url : `https://${url}`;
// //   };

// //   return (
// //     <div className="page no-scroll">
// //       <header className="navbar no-print">
// //         <div className="navbar-left">
// //           <span className="brand">Co-Guide</span>
// //           <span className="back-link" onClick={() => navigate("/dashboard")}>
// //             ← Back to Dashboard
// //           </span>
// //         </div>
// //         <div className="navbar-right">Resume Preview</div>
// //       </header>

// //       <div className="resume-page">
// //         <div className="resume-header">
// //           <div className="header-text">
// //             <h1>{data.firstName} {data.lastName}</h1>
// //             <h3 className="designation">{data.designation}</h3>
// //             <div className="objective">{data.objective}</div>

// //             <div className="contact">
// //               <strong>☎️:</strong> {data.phone}<br />
// //               <strong>📧:</strong> {data.email ? (
// //                 <a href={`mailto:${data.email.trim()}`} className="contact-link">
// //                   {data.email}
// //                 </a>
// //               ) : "N/A"}<br />
// //               <strong>📍:</strong> {data.address}<br />
// //               <strong>🔗:</strong> <a href={ensureUrl(data.linkedin)} target="_blank" rel="noopener noreferrer">{data.linkedin}</a><br />
// //               <strong>🐙:</strong> <a href={ensureUrl(data.github)} target="_blank" rel="noopener noreferrer">{data.github}</a>
// //             </div>
// //           </div>

// //           {data.photo && (
// //             <img
// //               src={data.photo}
// //               alt="Profile"
// //               className="resume-photo"
// //             />
// //           )}
// //         </div>

// //         <p className="summary">{data.summary}</p>

// //         {/* SKILLS */}
// //         <div className="section-title">SOFT SKILLS</div>
// //         <div className="list-container">
// //           {formatList(data.sskills)}
// //         </div>

// //         {/* ACADEMIC PERFORMANCE */}
// //         <div className="section-title">ACADEMIC PERFORMANCE</div>
// //         <div className="list-container" style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "15px" }}>
// //           Grand Total Points: {data.grandTotalPoints || 0}
// //         </div>

// //         {/* SKILLS */}
// //         <div className="section-title">TECHNICAL SKILLS</div>
// //         <div className="list-container">
// //           {data.skillsWithPoints && data.skillsWithPoints.length > 0 ? (
// //             data.skillsWithPoints.map((skill, index) => (
// //               <div key={index} className="list-item">
// //                 {skill.name}
// //               </div>
// //             ))
// //           ) : (
// //             formatList(data.tskills)
// //           )}
// //         </div>

// //         {/* EXPERIENCE */}
// //         <div className="section-title">EMPLOYMENT HISTORY</div>
// //         <div className="job">
// //           <strong>{data.experience}</strong>
// //         </div>

// //         {/* PROJECTS */}
// //         <div className="section-title">PROJECTS</div>
// //         <div className="list-container">
// //           {formatList(data.projects)}
// //         </div>

// //         {/* CERTIFICATIONS */}
// //         <div className="section-title">COURSES / CERTIFICATIONS</div>
// //         <div className="list-container">
// //           {formatList(data.certifications)}
// //         </div>

// //         {/* EDUCATION */}
// //         <div className="section-title">EDUCATION</div>
// //         <p>{data.education}</p>

// //         {/* ACHIEVEMENTS */}
// //         <div className="section-title">ACHIEVEMENTS</div>
// //         <div className="list-container">
// //           {formatList(data.achievements)}
// //         </div>

// //         {/* LANGUAGES */}
// //         <div className="section-title">LANGUAGES</div>
// //         <div className="list-container">
// //           {formatList(data.languages)}
// //         </div>

// //         <button className="print-btn" onClick={() => window.print()}>
// //           Print / Save as PDF
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }

// // export default ResumeTemplate;


// import { useNavigate } from "react-router-dom";
// import "../styles/ResumeTemplate.css";

// function ResumeTemplate({ data }) {
//   const navigate = useNavigate();

//   const formatList = (text) => {
//     if (!text) return null;
//     return text.split(",").map((item, index) => (
//       <li key={index}>{item.trim()}</li>
//     ));
//   };

//   const ensureUrl = (url) => {
//     if (!url) return "#";
//     return url.startsWith("http") ? url : `https://${url}`;
//   };

//   return (
//     <div className="page no-scroll">
//       {/* NAVBAR */}
//       <header className="navbar no-print">
//         <div className="navbar-left">
//           <span className="brand">Co-Guide</span>
//           <span className="back-link" onClick={() => navigate("/dashboard")}>
//             ← Back to Dashboard
//           </span>
//         </div>
//         <div className="navbar-right">Resume Preview</div>
//       </header>

//       {/* RESUME */}
//       <div className="resume">

//         {/* LEFT SIDEBAR */}
//         <div className="left">
//           {data.photo && (
//             <img src={data.photo} alt="Profile" className="profile" />
//           )}

//           <h2>{data.firstName} {data.lastName}</h2>
//           <p className="role">{data.designation}</p>

//           <div className="section">
//             <h3>CONTACT</h3>
//             <p>✉️Email<br /><span>{data.email}</span></p>
//             <p>☎️Phone<br /><span>{data.phone}</span></p>
//             <p>📍Address<br /><span>{data.address}</span></p>
//             <p>

//               🔗LinkedIn<br />
//               <span>
//                 <a href={ensureUrl(data.linkedin)} target="_blank" rel="noreferrer">
//                   {data.linkedin}
//                 </a>
//               </span>
//             </p>
//             <p>

//               🐙GitHub<br />
//               <span>
//                 <a href={ensureUrl(data.github)} target="_blank" rel="noreferrer">
//                   {data.github}
//                 </a>
//               </span>
//             </p>
//           </div>

//           <div className="section">
//             <h3>LANGUAGES</h3>
//             <ul>{formatList(data.languages)}</ul>
//           </div>

//           <div className="section">
//             <h3>CERTIFICATES</h3>
//             <ul>{formatList(data.certifications)}</ul>
//           </div>
//         </div>

//         {/* RIGHT CONTENT */}
//         <div className="right">

//           <div className="right-section">
//             <h3>SUMMARY</h3>
//             <p>{data.summary}</p>
//           </div>

//           <div className="right-section">
//             <h3>EDUCATION</h3>
//             <p>{data.education}</p>
//           </div>

//           <div className="right-section">
//             <h3>PROJECTS</h3>
//             <ul>{formatList(data.projects)}</ul>
//           </div>
//           <div className="right-section">
//             <h3>SOFT SKILLS</h3>
//             <div className="skills">
//               {data.skillsWithPoints?.length > 0
//                 ? data.skillsWithPoints.map((skill, i) => (
//                   <span key={i}>{skill.name}</span>
//                 ))
//                 : formatList(data.sskills)}
//             </div>
//           </div>
//           <div className="right-section">
//             <h3>TECHNICAL SKILLS</h3>
//             <div className="skills">
//               {data.skillsWithPoints?.length > 0
//                 ? data.skillsWithPoints.map((skill, i) => (
//                   <span key={i}>{skill.name}</span>
//                 ))
//                 : formatList(data.tskills)}
//             </div>
//           </div>

//           <div className="right-section">
//             <h3>ACHIEVEMENTS</h3>
//             <ul>{formatList(data.achievements)}</ul>
//           </div>
//           <div className="right-section">
//             <h3>EXPERIENCE</h3>
//             <p>{data.experience}</p>
//           </div>


//           <button className="print-btn no-print" onClick={() => window.print()}>
//             Print / Save as PDF
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ResumeTemplate;


import { useNavigate } from "react-router-dom";
import "../styles/ResumeTemplate.css";

function ResumeTemplate({ data, onBack }) {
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

      <div className="resume">
        {/* LEFT */}
        <div className="left">
          {data.photo && (
            <div className="photo-container">
              <img src={data.photo} alt="Profile" className="profile" />
              {data.grandTotalPoints !== undefined && (
                <div className="points-badge">
                  {data.grandTotalPoints} pts
                </div>
              )}
            </div>
          )}

          <h2>{data.firstName} {data.lastName}</h2>
          <p className="role">{data.designation}</p>

          <div className="section">
            <h3>CONTACT</h3>
            <p>📧: {data.email}</p>
            <p>☎️: {data.phone}</p>
            <p>📍: {data.address}</p>
            <p>
              🔗LinkedIn:<br />
              <span>
                <a href={ensureUrl(data.linkedin)} target="_blank" rel="noreferrer">
                  {data.linkedin}
                </a>
              </span>
            </p>
            <p>🐙GitHub:<br />
              <span>
                <a href={ensureUrl(data.github)} target="_blank" rel="noreferrer">{data.github}</a>
              </span>
            </p>

          </div>
          <div className="section">
            <h3>LANGUAGES</h3>
            <div>{formatList(data.languages)}</div>
          </div>
          {data.interests && (
            <div className="section">
              <h3>INTERESTS</h3>
              <div>{formatList(data.interests)}</div>
            </div>
          )}
          <div className="section">
            <h3>SOFT SKILLS</h3>
            <div>{formatList(data.sskills)}</div>
          </div>
          <div className="section">
            <h3>TECHNICAL SKILLS</h3>
            <div>{formatList(data.tskills)}</div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="right">
          <div className="right-section">
            <h3>SUMMARY</h3>
            <p>{data.summary}</p>
          </div>

          <div className="right-section">
            <h3>EDUCATION</h3>

            {(data.education || []).map((edu, index) => (
              <div key={index} style={{ marginBottom: "12px" }}>
                <strong>{edu.level}</strong><br />
                {edu.institution}<br />
                Year: {edu.year} | Score: {edu.percentage}
              </div>
            ))}
          </div>

          <div className="right-section">
            <h3>PROJECTS</h3>
            <div>{formatList(data.projects)}</div>
          </div>

          <div className="right-section">
            <h3>WORK EXPERIENCE</h3>
            <div>{formatList(data.experience)}</div>
          </div>

          <div className="right-section">
            <h3>ACHIEVEMENTS</h3>
            <div>{formatList(data.achievements)}</div>
          </div>

          <div className="right-section">
            <h3>CERTIFICATES</h3>
            <div>{formatList(data.certifications || data.certificates)}</div>
          </div>
          <button className="print-btn no-print" onClick={() => window.print()}>
            Print / Save as PDF
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResumeTemplate;
