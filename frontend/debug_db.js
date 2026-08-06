const mongoose = require("mongoose");
require("dotenv").config({ path: "./backend/.env" });
const Skill = require("./backend/models/Skill");

async function check() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected");
        const skills = await Skill.find({ name: { $in: ["React", "JavaScript", "Python"] } });
        console.log("SKILLS:", JSON.stringify(skills, null, 2));
        mongoose.connection.close();
    } catch (err) {
        console.error(err);
    }
}
check();
