const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const { GoogleGenAI } = require("@google/genai");
const aiLimiter = require("./middleware/ai-limiter");

const router = express.Router();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

router.post("/generate", aiLimiter, async (req, res) => {
    try {
        const prompt = req.body.prompt;

        if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
            return res.status(400).json({ message: "Prompt is required" });
        }

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt.trim()
        });

        res.json({
            reply: response.text
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

async function main() {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Explain what MERN stack is in 2 simple sentences."
        });

        console.log(response.text);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

if (require.main === module) {
    main();
}

module.exports = router;
