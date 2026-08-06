const express = require("express");
const Feedback = require("../models/Feedback");

const router = express.Router();

router.get("/test", (req, res) => {
    res.json({ message: "Feedback router is reachable" });
});

router.post("/", async (req, res) => {
    try {
        console.log("🔥 FEEDBACK DATA RECEIVED:", req.body);

        const { rating, comment, userEmail } = req.body;

        if (!rating || !comment) {
            return res.status(400).json({ message: "Rating and comment required" });
        }

        const feedback = new Feedback({
            rating: Number(rating), // force number
            comment,
            userEmail,
        });

        await feedback.save();

        console.log("✅ FEEDBACK SAVED");

        res.status(201).json({ message: "Feedback saved" });
    } catch (err) {
        console.error("❌ FEEDBACK ERROR:", err);
        res.status(500).json({ message: err.message });
    }
});

router.get("/", async (req, res) => {
    try {
        const feedbacks = await Feedback.find().sort({ createdAt: -1 });
        res.json(feedbacks);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch feedback" });
    }
});

module.exports = router;
