const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    category: {
        type: String,
        enum: ["technical", "non-technical"],
        required: true
    },
    points: {
        type: Number,
        default: 8 // default to Medium if not specified
    },
    trendFactor: {
        type: Number,
        default: 1.0
    },
    marketDemand: {
        type: String,
        enum: ["High", "Medium", "Low", "Analyzing", "Unknown"],
        default: "Unknown"
    },
    lastAIPointedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Skill", skillSchema);

