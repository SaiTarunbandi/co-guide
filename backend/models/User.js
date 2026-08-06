const mongoose = require("mongoose");

/* ================= EDUCATION SUB-SCHEMA ================= */
const EducationSchema = new mongoose.Schema(
  {
    level: {
      type: String,
      enum: ["SSC/CBSE", "12/Diploma", "BTech", "MTech", "MBA"],
      required: true
    },
    institution: {
      type: String,
      required: true
    },
    year: {
      type: String,
      required: true
    },
    percentage: {
      type: String,
      required: true
    }
  },
  { _id: false }
);

const UserSchema = new mongoose.Schema({
  firstName: String,
  middleName: String,
  lastName: String,
  email: { type: String, unique: true },
  designation: String,
  phone: String,
  password: String,
  education: {
    type: [EducationSchema],
    default: []
  },
  sskills: String,
  tskills: String,
  experience: String,
  projects: String,
  address: String,
  objective: String,
  summary: String,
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
  totalTechnicalPoints: {
    type: Number,
    default: 0
  },
  totalSoftSkillsPoints: {
    type: Number,
    default: 0
  },
  grandTotalPoints: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("User", UserSchema);

