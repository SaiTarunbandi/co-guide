// const mongoose = require("mongoose");

// const ResumeSchema = new mongoose.Schema(
//     {
//         firstName: String,
//         lastName: String,
//         email: String,
//         phone: String,
//         designation: String,
//         address: String,
//         objective: String,
//         summary: String,
//         education: String,
//         sskills: String,
//         tskills: String,
//         experience: String,
//         projects: String,
//         certifications: String,
//         achievements: String,
//         languages: String,
//         linkedin: String,
//         github: String,
//     },
//     { timestamps: true }
// );

// module.exports = mongoose.model("Resume", ResumeSchema);


const mongoose = require("mongoose");

/* ================= EDUCATION SUB-SCHEMA ================= */
const EducationSchema = new mongoose.Schema(
    {
        level: {
            type: String
        },
        institution: {
            type: String
        },
        year: {
            type: String
        },
        percentage: {
            type: String
        }
    },
    { _id: false }
);

/* ================= RESUME SCHEMA ================= */
const ResumeSchema = new mongoose.Schema(
    {
        firstName: String,
        middleName: String,
        lastName: String,
        email: String,
        phone: String,
        designation: String,
        address: String,
        objective: String,
        summary: String,

        // ✅ UPDATED EDUCATION
        education: {
            type: [EducationSchema],
            default: []
        },

        sskills: String,
        tskills: String,
        experience: String,
        projects: String,
        certifications: String,
        achievements: String,
        languages: String,
        interests: String,
        linkedin: String,
        github: String,
        photo: String,

        skillsWithPoints: [{
            name: String,
            points: Number,
            marketDemand: String,
            calculatedPoints: Number
        }],

        // Points tracking (redundant but useful for historical resumes)
        totalTechnicalPoints: Number,
        totalSoftSkillsPoints: Number,
        grandTotalPoints: Number,
    },
    { timestamps: true }
);

module.exports = mongoose.model("Resume", ResumeSchema);
