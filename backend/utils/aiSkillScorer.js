const Groq = require("groq-sdk");
require("dotenv").config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

/**
 * Categorize a list of technical skills into High, Medium, or Low market demand.
 * Returns an object with points assigned (10, 8, 6).
 * @param {string[]} skillNames 
 */
async function getSkillScores(skillNames) {
    if (!skillNames || skillNames.length === 0) return {};

    const prompt = `
Categorize the following technical skills into "High", "Medium", or "Low" market demand for the current year.
STRICT RULES:
- Output only a JSON object where keys are skill names and values are one of: "High", "Medium", "Low".
- NO markdown, NO code blocks, NO extra text.
- High: 10 points (Highly sought after, trending, top-tier tech)
- Medium: 8 points (Stable, widely used, standard tech)
- Low: 6 points (Legacy, niche, or declining demand)
- Be objective based on current industry trends.

Skills: ${skillNames.join(", ")}
    `;

    try {
        const completion = await groq.chat.completions.create({
            model: "llama-3.1-8b-instant",
            messages: [{ role: "user", content: prompt }],
        });

        const content = completion.choices[0]?.message?.content || "{}";
        console.log("Raw AI Skill Scoring Response:", content);
        let demandMapping = {};

        try {
            // Remove markdown or extra text if present
            let cleanContent = content;
            if (content.includes("```")) {
                const match = content.match(/```(?:json)?([\s\S]+?)```/);
                if (match) cleanContent = match[1];
            }
            demandMapping = JSON.parse(cleanContent.trim());
        } catch (parseError) {
            console.error("Failed to parse AI response for skill scores. Attempting manual regex fallback.");
            // Simple regex fallback for common mistake: "Skill": "High"
            const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            for (const skill of skillNames) {
                const regex = new RegExp(`"${escapeRegExp(skill)}"\\s*:\\s*"(\\w+)"`, "i");
                const match = content.match(regex);
                if (match) demandMapping[skill] = match[1];
            }
        }

        const scores = {};
        for (const skill of skillNames) {
            if (skill.toLowerCase() === "analyzing") {
                scores[skill] = { points: 4, demand: "Low" };
                continue;
            }
            const demand = (demandMapping[skill] || "Medium").trim();
            if (demand.toLowerCase() === "high") {
                scores[skill] = { points: 10, demand: "High" };
            } else if (demand.toLowerCase() === "low") {
                scores[skill] = { points: 6, demand: "Low" };
            } else {
                scores[skill] = { points: 8, demand: "Medium" };
            }
        }

        return scores;
    } catch (error) {
        console.error("AI Skill Scoring Error:", error);
        return {};
    }
}

module.exports = { getSkillScores };
