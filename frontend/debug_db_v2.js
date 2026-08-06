const mongoose = require("mongoose");
require("dotenv").config({ path: "./backend/.env" });
const Skill = require("./backend/models/Skill");

async function check() {
    try {
        console.log("Connecting to:", process.env.MONGO_URI);
        await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
        console.log("Connected");
        const count = await Skill.countDocuments();
        console.log("Total skills in DB:", count);
        mongoose.connection.close();
        process.exit(0);
    } catch (err) {
        console.error("DEBUG DB ERROR:", err);
        process.exit(1);
    }
}
check();
