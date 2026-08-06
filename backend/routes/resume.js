const express = require("express");
const Resume = require("../models/Resume");
const router = express.Router();

// SAVE RESUME
router.post("/save", async (req, res) => {
    console.log(">>> RESUME SAVE REQUEST RECEIVED <<<");
    console.log("PAYLOAD:", JSON.stringify(req.body, null, 2));
    try {
        const resume = new Resume(req.body);
        await resume.save();
        console.log("✅ RESUME SAVED SUCCESSFULLY:", resume._id);

        res.status(201).json({
            message: "Resume saved successfully",
            resumeId: resume._id,
            debug_version: "v4-stripped-ids"
        });
    } catch (error) {
        console.error("CRITICAL SAVE ERROR:", error);
        res.status(500).json({
            error: "IDENTIFIER_V6: " + (error.message || "Unknown error occurred"),
            fullError: JSON.stringify(error, Object.getOwnPropertyNames(error)),
            stack: error.stack
        });
    }
});

module.exports = router;
