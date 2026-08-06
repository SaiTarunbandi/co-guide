const mongoose = require("mongoose");
const { getSkillScores } = require("./utils/aiSkillScorer");
const Skill = require("./models/Skill");
require("dotenv").config();

async function testScoring() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ Connected to MongoDB");

        const testSkills = ["React", "Python", "COBOL", "Tailwind CSS"];
        console.log(`Testing skills: ${testSkills.join(", ")}`);

        const scores = await getSkillScores(testSkills);
        console.log("AI Scores:", JSON.stringify(scores, null, 2));

        for (const skillName in scores) {
            const { points, demand } = scores[skillName];
            console.log(`Skill: ${skillName} -> Points: ${points}, Demand: ${demand}`);
            
            // Check if saved to DB correctly
            const savedSkill = await Skill.findOneAndUpdate(
                { name: { $regex: new RegExp(`^${skillName}$`, 'i') } },
                { name: skillName, category: 'technical', points, marketDemand: demand, lastAIPointedAt: new Date() },
                { upsert: true, new: true }
            );
            console.log(`Saved to DB: ${savedSkill.name} with ${savedSkill.points} points (${savedSkill.marketDemand})`);
        }

        mongoose.connection.close();
    } catch (error) {
        console.error("Test failed:", error);
    }
}

testScoring();
