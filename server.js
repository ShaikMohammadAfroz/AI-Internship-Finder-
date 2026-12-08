const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const Groq = require("groq-sdk");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Initialize Groq AI
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

// ===============================
// Home Page
// ===============================

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Helper to call Groq with fallback models
async function getGroqCompletion(messages) {
    const models = [
        process.env.GROQ_MODEL || "openai/gpt-oss-120b",
        "qwen/qwen3.8-27b",
        "openai/gpt-oss-20b"
    ];

    let lastError = null;
    for (const model of models) {
        try {
            console.log(`[Groq] Requesting model: ${model}`);
            const response = await groq.chat.completions.create({
                model,
                messages,
                temperature: 0.6
            });
            if (response && response.choices && response.choices.length > 0) {
                return response.choices[0].message.content;
            }
        } catch (err) {
            console.warn(`[Groq] Model ${model} error: ${err.message}`);
            lastError = err;
        }
    }
    throw lastError || new Error("All Groq models failed.");
}

// ===============================
// AI Recommendation API
// ===============================

app.post("/api/recommend", async (req, res) => {

    try {

        const { skills } = req.body;

        if (!skills || !skills.trim()) {
            return res.status(400).json({
                error: "Please enter your skills."
            });
        }

        const prompt = `
You are an expert AI Career Advisor and Tech Internship Mentor.

A student has entered their current skills and background:
"${skills.trim()}"

Provide high-impact, practical advice formatted in clean Markdown with the following 5 distinct sections:

### 🎯 1. Best Internship Roles
Recommend 3 to 4 specific, realistic internship job titles they are qualified to apply for right now based on their stack.

### 🏢 2. Top Companies Hiring For These Roles
List 4-5 well-known tech companies or fast-growing startups actively hiring for these positions, with a brief note on why.

### 🚀 3. Technologies & Frameworks to Learn Next
- IMPORTANT: Do NOT re-recommend programming languages the student already listed!
- Instead, suggest 3-4 modern, industry-standard frameworks, libraries, databases, or developer tools that directly complement and elevate their existing stack (e.g., if they know React, suggest Next.js, TypeScript, or Tailwind CSS; if they know Python, suggest FastAPI, PostgreSQL, or Docker).
- For each recommendation, explain in one sentence why it gives them a competitive advantage.

### 💡 4. Standout Portfolio Project Ideas
Suggest 2 unique, impressive project ideas that combine their current skills with the next-step tools to make their resume stand out to recruiters.

### 🗺️ 5. Step-by-Step 5-Point Action Roadmap
Provide a concrete, actionable 5-step roadmap (from GitHub/portfolio prep to applying and interview readiness) to land an internship within 3 to 6 months.

Keep the tone encouraging, professional, and clear. Use bullet points and bold keywords for readability.
`;

        const content = await getGroqCompletion([
            { role: "user", content: prompt }
        ]);

        res.json({
            recommendation: content
        });

    } catch (err) {

        console.error("===== Groq Error =====");
        console.error(err);

        res.status(500).json({
            error: err.message || "Unable to get AI recommendation."
        });

    }

});

// ===============================
// Test Groq API
// ===============================

app.get("/api/test", async (req, res) => {

    try {

        const content = await getGroqCompletion([
            { role: "user", content: "Say Hello and confirm you are online." }
        ]);

        res.json({
            success: true,
            text: content
        });

    } catch (err) {
        console.error("===== Test Error =====");
        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

// ===============================
// Internship API
// ===============================

app.get("/api/internships", (req, res) => {

    res.json([

        {
            company: "Google",
            role: "Frontend Developer Intern",
            location: "Bangalore",
            stipend: 35000
        },

        {
            company: "Microsoft",
            role: "Backend Developer Intern",
            location: "Hyderabad",
            stipend: 30000
        },

        {
            company: "Amazon",
            role: "Cloud Intern",
            location: "Chennai",
            stipend: 25000
        },

        {
            company: "Infosys",
            role: "Java Developer Intern",
            location: "Bangalore",
            stipend: 22000
        },

        {
            company: "TCS",
            role: "Python Developer Intern",
            location: "Mumbai",
            stipend: 20000
        },

        {
            company: "Wipro",
            role: "Web Developer Intern",
            location: "Remote",
            stipend: 15000
        }
        

    ]);

});

// ===============================
// Start Server
// ===============================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log("");
    console.log("====================================");
    console.log(" AI Internship Finder Started");
    console.log("====================================");
    console.log(`Server: http://localhost:${PORT}`);
    console.log(`Test AI: http://localhost:${PORT}/api/test`);
    console.log("====================================");

});
