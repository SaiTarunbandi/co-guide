const mongoose = require("mongoose");
require("dotenv").config();

const Skill = require("./models/Skill");

const predefinedSkills = [
    // Programming Languages
    { name: "JavaScript", category: "technical", trendFactor: 1.5 },
    { name: "Python", category: "technical", trendFactor: 1.5 },
    { name: "Java", category: "technical", trendFactor: 1.0 },
    { name: "C++", category: "technical", trendFactor: 1.0 },
    { name: "C", category: "technical", trendFactor: 0.8 },
    { name: "TypeScript", category: "technical", trendFactor: 1.5 },
    { name: "PHP", category: "technical", trendFactor: 0.8 },
    { name: "Ruby", category: "technical", trendFactor: 0.8 },
    { name: "Go", category: "technical", trendFactor: 1.3 },
    { name: "Swift", category: "technical", trendFactor: 1.0 },
    { name: "Kotlin", category: "technical", trendFactor: 1.0 },

    // Frontend Frameworks/Libraries
    { name: "React", category: "technical", trendFactor: 1.5 },
    { name: "Angular", category: "technical", trendFactor: 1.0 },
    { name: "Vue.js", category: "technical", trendFactor: 1.0 },
    { name: "Next.js", category: "technical", trendFactor: 1.5 },
    { name: "Svelte", category: "technical", trendFactor: 1.1 },

    // Backend Frameworks
    { name: "Node.js", category: "technical", trendFactor: 1.5 },
    { name: "Express.js", category: "technical", trendFactor: 1.1 },
    { name: "Django", category: "technical", trendFactor: 1.0 },
    { name: "Flask", category: "technical", trendFactor: 1.0 },
    { name: "Spring Boot", category: "technical", trendFactor: 1.3 },
    { name: "ASP.NET", category: "technical", trendFactor: 1.0 },
    { name: "Laravel", category: "technical", trendFactor: 0.8 },

    // Databases
    { name: "MongoDB", category: "technical" },
    { name: "MySQL", category: "technical" },
    { name: "PostgreSQL", category: "technical" },
    { name: "Redis", category: "technical" },
    { name: "Oracle", category: "technical" },
    { name: "SQLite", category: "technical" },
    { name: "Firebase", category: "technical" },

    // Cloud & DevOps
    { name: "AWS", category: "technical" },
    { name: "Azure", category: "technical" },
    { name: "Google Cloud", category: "technical" },
    { name: "Docker", category: "technical" },
    { name: "Kubernetes", category: "technical" },
    { name: "Jenkins", category: "technical" },
    { name: "Git", category: "technical" },
    { name: "GitHub", category: "technical" },
    { name: "GitLab", category: "technical" },

    // Web Technologies
    { name: "HTML", category: "technical" },
    { name: "CSS", category: "technical" },
    { name: "SASS", category: "technical" },
    { name: "Bootstrap", category: "technical" },
    { name: "Tailwind CSS", category: "technical" },
    { name: "REST API", category: "technical" },
    { name: "GraphQL", category: "technical" },

    // Mobile Development
    { name: "React Native", category: "technical" },
    { name: "Flutter", category: "technical" },
    { name: "Android", category: "technical" },
    { name: "iOS", category: "technical" },

    // Data Science & AI
    { name: "Machine Learning", category: "technical" },
    { name: "TensorFlow", category: "technical" },
    { name: "PyTorch", category: "technical" },
    { name: "Pandas", category: "technical" },
    { name: "NumPy", category: "technical" },
    { name: "Scikit-learn", category: "technical" },

    // Testing
    { name: "Jest", category: "technical" },
    { name: "Mocha", category: "technical" },
    { name: "Selenium", category: "technical" },
    { name: "Cypress", category: "technical" },
    { name: "JUnit", category: "technical" },

    // Other Tools
    { name: "Webpack", category: "technical" },
    { name: "Babel", category: "technical" },
    { name: "Redux", category: "technical" },
    { name: "Postman", category: "technical" },
    { name: "Jira", category: "technical" },
    { name: "Linux", category: "technical" },
    { name: "Unix", category: "technical" },
    { name: "Bash", category: "technical" },
    { name: "Shell Scripting", category: "technical" },
    { name: "PowerShell", category: "technical" },

    // Additional Cloud & DevOps
    { name: "Terraform", category: "technical" },
    { name: "Ansible", category: "technical" },
    { name: "CircleCI", category: "technical" },
    { name: "Travis CI", category: "technical" },
    { name: "Heroku", category: "technical" },
    { name: "Netlify", category: "technical" },
    { name: "Vercel", category: "technical" },
    { name: "DigitalOcean", category: "technical" },

    // Additional AI/ML
    { name: "Keras", category: "technical" },
    { name: "OpenCV", category: "technical" },
    { name: "NLP", category: "technical" },
    { name: "Deep Learning", category: "technical" },
    { name: "Computer Vision", category: "technical" },

    // Big Data
    { name: "Hadoop", category: "technical" },
    { name: "Spark", category: "technical" },
    { name: "Kafka", category: "technical" },
    { name: "Elasticsearch", category: "technical" },

    // Cybersecurity
    { name: "Penetration Testing", category: "technical" },
    { name: "Ethical Hacking", category: "technical" },
    { name: "Network Security", category: "technical" },
    { name: "Cryptography", category: "technical" },

    // Blockchain
    { name: "Solidity", category: "technical" },
    { name: "Web3.js", category: "technical" },
    { name: "Smart Contracts", category: "technical" },

    // Finance & Analytics
    { name: "Financial Analyst", category: "technical" },
    { name: "Risk Analyst", category: "technical" },
    { name: "Accountant", category: "technical" },
    { name: "Business Intelligence Analyst", category: "technical" },

    // Professional / Role-Based Skills
    { name: "Lecturer", category: "technical" },
    { name: "Corporate Trainer", category: "technical" },
    { name: "Instructional Designer", category: "technical" },
    { name: "Researcher", category: "technical" },
    { name: "Stakeholder Management", category: "technical" },
];

async function seedSkills() {
    try {
        const uri = process.env.MONGO_URI;
        if (!uri) {
            throw new Error("MONGO_URI is undefined in .env");
        }
        console.log("Attempting to connect to MongoDB with URI:", uri.substring(0, 20) + "...");

        await mongoose.connect(uri);
        console.log("✅ Connected to MongoDB");

        // Clear existing skills
        await Skill.deleteMany({});
        console.log("🗑️  Cleared existing skills");

        // Insert predefined skills
        await Skill.insertMany(predefinedSkills);
        console.log(`✅ Seeded ${predefinedSkills.length} skills successfully!`);

        mongoose.connection.close();
        console.log("🔌 Database connection closed");
    } catch (error) {
        console.error("❌ Error seeding skills:", error);
        process.exit(1);
    }
}

seedSkills();
