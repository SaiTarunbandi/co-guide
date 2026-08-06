const mongoose = require("mongoose");

const FeedbackSchema = new mongoose.Schema(
    {
        rating: {
            type: Number,
            required: true,
        },
        comment: {
            type: String,
            required: true,
        },
        userEmail: {
            type: String,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Feedback", FeedbackSchema);
