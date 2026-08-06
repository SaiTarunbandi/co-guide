require("dotenv").config();


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Groq = require("groq-sdk");
const authRoutes = require("./routes/auth");

const resumeRoutes = require("./routes/resume");
const skillRoutes = require("./routes/skillRoutes");


const app = express();
const PORT = process.env.PORT || 5000;
const feedbackRoutes = require("./routes/feedback");

// Middleware
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

//  DEBUG LOGGER: See all incoming requests hitting the backend
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use("/api/feedback", feedbackRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/skills", skillRoutes);
// Database Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Atlas Connected"))
  .catch((err) =>
    console.error("❌ MongoDB Connection Error:", err.message)
  );

// Routes
app.use("/api/auth", authRoutes);

// Groq Setup
if (!process.env.GROQ_API_KEY) {
  throw new Error("GROQ_API_KEY environment variable is not set.");
}

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// Generate Content and Quiz Route
app.post("/api/generate-content-and-quiz", async (req, res) => {
  const { topic } = req.body;
  if (!topic) return res.status(400).json({ error: "Topic required" });

  try {
    // STEP 1: Generate content
    const contentCompletion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: `
Explain "${topic}" clearly for students.

Include:
Definition
Detailed explanation (6–8 short paragraphs)
Examples
Applications
`,
        },
      ],
    });

    const contentText = contentCompletion.choices[0]?.message?.content || "";

    // STEP 2: Generate Quiz
    const quizCompletion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "user",
          content: `
Create 10 MULTIPLE CHOICE QUESTIONS based on the topic "${topic}".

STRICT RULES (DO NOT BREAK):
- Each question MUST have 4 options
- Options MUST be an ARRAY of strings
- Exactly 4 options per question
- One correct answer ONLY
- correctAnswer must be A, B, C, or D
- Correct answer position MUST vary
- DO NOT give questions without options
- OUTPUT ONLY VALID JSON
- NO explanations
- NO markdown
- NO extra text

FORMAT EXACTLY LIKE THIS:

[
  {
    "question": "Question text",
    "options": [
      "Option text 1",
      "Option text 2",
      "Option text 3",
      "Option text 4"
    ],
    "correctAnswer": "B"
  }
]
      `
        }
      ]
    });

    const quizText = quizCompletion.choices[0]?.message?.content || "[]";
    let quiz = [];
    try {
      quiz = JSON.parse(quizText);
    } catch (e) {
      console.error("Failed to parse quiz JSON", e);

      const cleanedQuizText = quizText.replace(/```json/g, "").replace(/```/g, "").trim();
      try {
        quiz = JSON.parse(cleanedQuizText);
      } catch (e2) {
        console.error("Still failed to parse quiz JSON");
      }
    }

    // Validate Quiz Structure
    if (Array.isArray(quiz)) {
      quiz = quiz.map(q => ({
        ...q,
        options: q.options || ["Option A", "Option B", "Option C", "Option D"] // Fallback
      }));
    } else {
      console.error("Quiz content is not an array:", quiz);
      quiz = [];
    }

    console.log("Generated Quiz Data (First Question):", quiz[0]); // DEBUG LOG

    res.json({ content: contentText, quiz });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI generation failed" });
  }
});
app.post("/api/ping", (req, res) => {
  console.log("PING HIT");
  res.json({ message: "pong" });
});


app.listen(PORT, () =>
  console.log(`✅ Backend running at http://localhost:${PORT}`)
);
