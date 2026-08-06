const mongoose = require("mongoose");
const { getSkillScores } = require("./utils/aiSkillScorer");
const Skill = require("./models/Skill");
require("dotenv").config();

async function migrateSkills() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ Connected to MongoDB");

        // Fetch all technical skills that don't have a valid marketDemand
        const skills = await Skill.find({ 
            category: 'technical',
            marketDemand: { $nin: ["High", "Medium", "Low"] }
        });

        if (skills.length === 0) {
            console.log("No skills need migration.");
            process.exit(0);
        }

        console.log(`Migrating ${skills.length} skills...`);
        const skillNames = skills.map(s => s.name);
        
        const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        
        // Split into chunks of 20 to avoid prompt length issues
        const chunk = 20;
        for (let i = 0; i < skillNames.length; i += chunk) {
            const currentBatch = skillNames.slice(i, i + chunk);
            console.log(`Processing batch: ${currentBatch.join(", ")}`);
            
            const scores = await getSkillScores(currentBatch);
            
            for (const skillName in scores) {
                const { points, demand } = scores[skillName];
                await Skill.findOneAndUpdate(
                    { name: { $regex: new RegExp(`^${escapeRegExp(skillName)}$`, 'i') }, category: 'technical' },
                    { points, marketDemand: demand, lastAIPointedAt: new Date() }
                );
                console.log(`Updated ${skillName}: ${demand} (${points} pts)`);
            }
        }

        console.log("✅ Migration complete!");
        mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error("Migration failed:", error);
        process.exit(1);
    }
}

migrateSkills();
