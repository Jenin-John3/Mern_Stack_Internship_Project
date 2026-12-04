const express = require("express");
const { GoogleGenAI } = require("@google/genai");
const aiLimiter = require("./middleware/ai-limiter");

const router = express.Router();

function getFriendlyError(error) {
    let message = error.message || "Failed to generate response";
    let status = error.status || 500;

    try {
        const parsed = JSON.parse(message);
        if (parsed.error) {
            message = parsed.error.message || message;
            status = parsed.error.code || status;
        }
    } catch (e) {}

    if ((status === 400 || status === 401) && message.includes("API key")) {
        return { status: 401, message: "Your Gemini API key is not valid. Create a new key and put it in Backend/.env" };
    }

    if (status === 403) {
        return { status: 403, message: "Gemini rejected this API key: " + message };
    }

    if (status === 429) {
        return { status: 429, message: "Gemini limit reached. Please wait a minute and try again." };
    }

    return { status: 500, message: message };
}

router.post("/generate", aiLimiter, async (req, res) => {
    const prompt = req.body.prompt;

    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
        return res.status(400).json({ message: "Prompt is required" });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || !apiKey.trim()) {
        return res.status(500).json({ message: "GEMINI_API_KEY is missing in Backend/.env" });
    }

    try {
        const ai = new GoogleGenAI({ apiKey: apiKey.trim() });

        const response = await ai.models.generateContent({
            model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
            contents: prompt.trim()
        });

        res.json({ reply: response.text || "No reply received." });
    } catch (error) {
        const friendly = getFriendlyError(error);
        console.error("Gemini error:", friendly.message);
        res.status(friendly.status).json({ message: friendly.message });
    }
});

module.exports = router;
