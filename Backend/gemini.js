const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const { GoogleGenAI } = require("@google/genai");
const aiLimiter = require("./middleware/ai-limiter");

const router = express.Router();

router.post("/generate", aiLimiter, async (req, res) => {
    try {
        require("dotenv").config({ path: path.join(__dirname, ".env"), override: true });
        const prompt = req.body.prompt;

        if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
            return res.status(400).json({ message: "Prompt is required" });
        }

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({ message: "GEMINI_API_KEY is missing in Backend/.env" });
        }

        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY.trim() });

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt.trim()
        });

        res.json({
            reply: response.text
        });
    } catch (error) {
        let errorMessage = error.message || "Failed to generate response";
        try {
            const parsed = JSON.parse(errorMessage);
            if (parsed.error && parsed.error.message) {
                errorMessage = parsed.error.message;
            }
        } catch (e) {}
        res.status(500).json({ message: errorMessage });
    }
});

module.exports = router;
