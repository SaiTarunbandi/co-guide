const express = require("express");
const Skill = require("../models/Skill");
const User = require("../models/User");

const router = express.Router();

router.post("/search-skill", async (req, res) => {
    try {
        const { userId, skillName } = req.body;

        const skill = await Skill.findOne({
            name: skillName,
            category: "technical"
        });

        if (!skill) {
            return res.status(404).json({
                message: "Skill not technical or not found"
            });
        }

        const user = await User.findById(userId).populate("technicalSkills");

        // Check if skill exists in profile
        const skillExists = user.technicalSkills.some(
            s => s._id.toString() === skill._id.toString()
        );

        if (!skillExists) {
            return res.status(400).json({
                message: "Skill not added in profile"
            });
        }

        // Add predefined points
        user.totalTechnicalPoints += skill.points;
        await user.save();

        res.status(200).json({
            message: `Points added for ${skill.name}`,
            addedPoints: skill.points,
            totalTechnicalPoints: user.totalTechnicalPoints
        });

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;

