const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Skill = require("../models/Skill");
const { getSkillScores } = require("../utils/aiSkillScorer");
const { OAuth2Client } = require("google-auth-library");

const router = express.Router();
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

router.post("/google-login", async (req, res) => {
  try {
    const { token } = req.body;
    console.log("Google Login Attempt with token:", token ? "Token received" : "No token");

    if (!token) {
      console.log("Google Login Failed: Missing token");
      return res.status(400).json({ message: "Token is required" });
    }

    let ticket;
    try {
      ticket = await client.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
    } catch (verifyErr) {
      console.error("Google Token Verification Failed:", verifyErr.message);
      return res.status(401).json({ message: "Invalid Google token" });
    }

    const payload = ticket.getPayload();
    const { email, given_name, family_name } = payload;
    console.log("Google Payload verified for:", email);

    let user = await User.findOne({ email });

    if (!user) {
      user = new User({
        firstName: given_name,
        lastName: family_name,
        email: email,
        // No password for Google users
      });
      await user.save();
      console.log("✅ NEW GOOGLE USER SAVED TO DB:", email);
    } else {
      // Update names if they are missing
      let modified = false;
      if (!user.firstName) { user.firstName = given_name; modified = true; }
      if (!user.lastName) { user.lastName = family_name; modified = true; }
      if (modified) await user.save();
      console.log("✅ RETURNING GOOGLE USER LOGGED IN:", email);
    }

    const userObj = user.toObject();
    delete userObj.password;

    res.json({
      message: "Google login successful",
      user: userObj,
    });
  } catch (err) {
    console.error("Google Login Catch Block Error:", err);
    res.status(500).json({ message: "Google login failed due to server error" });
  }
});


router.post("/register", async (req, res) => {
  try {
    console.log(" REGISTER DATA:", req.body);

    const { firstName, middleName, lastName, email, phone, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      firstName,
      middleName,
      lastName,
      email,
      phone,
      password: hashedPassword,
    });

    await user.save();
    console.log("✅ USER SAVED TO DB");

    res.json({ message: "Signup successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Signup failed" });
  }
});

/* LOGIN */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Login Attempt:", email);

    const user = await User.findOne({ email });
    if (!user) {
      console.log("Login Failed: User not found", email);
      return res.status(400).json({ message: "User not found" });
    }

    if (!user.password) {
      console.log("Login Failed: User has no password (likely Google user)", email);
      return res.status(400).json({ message: "Please use Google login for this account" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log("Login Failed: Invalid password", email);
      return res.status(400).json({ message: "Invalid password" });
    }

    // Return user object without password
    const userObj = user.toObject();
    delete userObj.password;

    console.log("Login Success:", email);

    res.json({
      message: "Login successful",
      user: userObj,
    });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: "Login failed" });
  }
});

/* UPDATE PROFILE */
router.put("/update", async (req, res) => {
  try {
    const { email, tskills, ...updates } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required to identify user" });
    }

    // 1. Fetch existing user first to get current data
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 2. Merge existing user data with updates
    // We want to calculate points based on LATEST tskills/sskills (from body or DB)
    const finalTSkills = tskills !== undefined ? tskills : user.tskills;
    const finalSSkills = updates.sskills !== undefined ? updates.sskills : user.sskills;

    // 3. Recalculate Technical Points
    let skillsWithPoints = [];
    let totalTechnicalPoints = 0;

    if (finalTSkills) {
      const userSkills = finalTSkills.split(',').map(s => s.trim()).filter(s => s);
      const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      // Identify skills that need AI scoring (not in DB or Unknown demand)
      const skillsToScore = [];
      const skillCache = {};

      for (const userSkill of userSkills) {
        const escapedSkill = escapeRegExp(userSkill);
        const matchedSkill = await Skill.findOne({
          name: { $regex: new RegExp(`^${escapedSkill}$`, 'i') },
          category: 'technical'
        });

        if (matchedSkill && ["High", "Medium", "Low"].includes(matchedSkill.marketDemand)) {
          skillCache[userSkill.toLowerCase()] = {
            name: matchedSkill.name,
            points: matchedSkill.points,
            marketDemand: matchedSkill.marketDemand,
            trendFactor: matchedSkill.trendFactor
          };
        } else {
          skillsToScore.push(userSkill);
        }
      }

      // Call AI for missing skills
      if (skillsToScore.length > 0) {
        console.log(`Calling AI to score skills: ${skillsToScore.join(", ")}`);
        const aiScores = await getSkillScores(skillsToScore);
        
        for (const skillName in aiScores) {
          const { points, demand } = aiScores[skillName];
          
          // Update or create skill in DB
          await Skill.findOneAndUpdate(
            { name: { $regex: new RegExp(`^${escapeRegExp(skillName)}$`, 'i') }, category: 'technical' },
            { 
              name: skillName, 
              category: 'technical', 
              points: points, 
              marketDemand: demand, 
              lastAIPointedAt: new Date() 
            },
            { upsert: true, new: true }
          );

          skillCache[skillName.toLowerCase()] = {
            name: skillName,
            points: points,
            marketDemand: demand,
            trendFactor: 1.0
          };
        }
      }

      // Final calculation for all user skills
      for (const userSkill of userSkills) {
        const cached = skillCache[userSkill.toLowerCase()];
        if (cached) {
          const actualPoints = cached.points * (cached.trendFactor || 1);
          skillsWithPoints.push({
            name: cached.name,
            points: cached.points,
            marketDemand: cached.marketDemand,
            calculatedPoints: actualPoints
          });
          totalTechnicalPoints += actualPoints;
        } else {
          // Fallback for failed AI/DB lookup
          skillsWithPoints.push({ name: userSkill, points: 5, marketDemand: "Low (Default)", calculatedPoints: 5 });
          totalTechnicalPoints += 5;
        }
      }
    }

    // 4. Recalculate Soft Skills Points
    let totalSoftPoints = 0;
    if (finalSSkills) {
      const softSkills = finalSSkills.split(',').map(s => s.trim()).filter(s => s);
      totalSoftPoints = softSkills.length;
    }

    // 5. Calculate Grand Total
    const grandTotalPoints = totalTechnicalPoints + totalSoftPoints;

    // 6. Apply updates
    // Ensure we update the helper fields in the payload 
    updates.tskills = finalTSkills;
    updates.sskills = finalSSkills; // Ensure this is set
    updates.skillsWithPoints = skillsWithPoints;
    updates.totalTechnicalPoints = totalTechnicalPoints;
    updates.totalSoftSkillsPoints = totalSoftPoints;
    updates.grandTotalPoints = grandTotalPoints;

    console.log(`Calculating Points for ${email}: Tech=${totalTechnicalPoints}, Soft=${totalSoftPoints}, Grand=${grandTotalPoints}`);

    // Update the user document
    const updatedUser = await User.findOneAndUpdate({ email }, updates, { new: true });

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const userObj = updatedUser.toObject();
    delete userObj.password;

    console.log(`✅ Profile updated for ${email}. Total Technical Points: ${totalTechnicalPoints}`);

    res.json({
      message: "Profile updated successfully",
      user: userObj,
      skillsWithPoints,
      totalTechnicalPoints: totalTechnicalPoints,
      totalSoftSkillsPoints: userObj.totalSoftSkillsPoints,
      grandTotalPoints: userObj.grandTotalPoints
    });

  } catch (err) {
    console.error("Update Error:", err);
    res.status(500).json({ message: "Update failed" });
  }
});
router.get("/profile/:email", async (req, res) => {
  try {
    const { email } = req.params;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const userObj = user.toObject();
    delete userObj.password;

    res.json({
      message: "Profile fetched successfully",
      user: userObj
    });
  } catch (err) {
    console.error("Fetch Profile Error:", err);
    res.status(500).json({ message: "Failed to fetch profile" });
  }
});

module.exports = router;

