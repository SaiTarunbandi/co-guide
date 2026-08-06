const express = require("express");
const Skill = require("../models/Skill");
const router = express.Router();

// GET all available skills
router.get("/", async (req, res) => {
    try {
        const skills = await Skill.find({}).sort({ name: 1 });
        res.json({ skills });
    } catch (error) {
        console.error("Error fetching skills:", error);
        res.status(500).json({ error: "Failed to fetch skills" });
    }
});

module.exports = router;
