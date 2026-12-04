const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env"), quiet: true });

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userRouter = require("./userrouter");
const cookieRouter = require("./cookie-domain");
const authRoutes = require("./routes/authRoutes");
const geminiRoutes = require("./gemini");

const requiredKeys = ["MONGODB_URI", "JWT_SECRET", "GEMINI_API_KEY"];
const missingKeys = requiredKeys.filter((key) => !process.env[key]);

if (missingKeys.length > 0) {
    console.error("Missing in Backend/.env:", missingKeys.join(", "));
    console.error("Copy Backend/.env.example to Backend/.env and fill in your own values.");
    process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "../Frontend")));

app.use((req, res, next) => {
    console.log(req.method, req.originalUrl);
    next();
});

app.use("/", userRouter);
app.use("/", cookieRouter);
app.use("/api/auth", authRoutes);
app.use("/api/ai", geminiRoutes);

app.use((err, req, res, next) => {
    const status = err.status || 400;
    res.status(status).json({ message: err.message || "Server error" });
});

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.error("MongoDB connection error:", err.message);
    });

app.listen(PORT, (error) => {
    if (error) {
        console.error(`Port ${PORT} is already in use. Close the other server and try again.`);
        process.exit(1);
    }
    console.log(`Server running on http://localhost:${PORT}`);
});
