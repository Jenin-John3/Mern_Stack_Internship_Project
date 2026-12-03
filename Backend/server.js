const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userRouter = require("./userrouter");
const cookieRouter = require("./cookie-domain");
const authRoutes = require("./routes/authRoutes");
const geminiRoutes = require("./gemini");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "../Frontend")));

const middleware = (req, res, next) => {
    console.log("URL METHOD", req.url);
    console.log("URL : ", req.originalUrl);
    next();
};
app.use(middleware);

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
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error("MongoDB connection error:", err.message);
        process.exit(1);
    });
