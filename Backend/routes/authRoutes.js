const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const AuthUser = require("../model/authModel");
const { verifyToken, allowRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "Name, email, and password are required." });
        }

        const existingUser = await AuthUser.findOne({ email: email.toLowerCase().trim() });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists with this email." });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new AuthUser({
            name,
            email,
            password: hashedPassword,
            role: role === "admin" ? "admin" : "user"
        });

        await newUser.save();

        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required." });
        }

        const user = await AuthUser.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password." });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password." });
        }

        const secret = process.env.JWT_SECRET || "mysecretkey123";
        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                role: user.role
            },
            secret,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        });

        res.json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get("/profile", verifyToken, async (req, res) => {
    try {
        const user = await AuthUser.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }
        res.json({
            message: "Logged-in user profile",
            user
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get("/user-dashboard", verifyToken, allowRoles("user", "admin"), (req, res) => {
    res.json({
        message: "Welcome to the user dashboard",
        loggedInUser: req.user
    });
});

router.get("/admin", verifyToken, allowRoles("admin"), (req, res) => {
    res.json({
        message: "Welcome Admin! You have full access.",
        loggedInUser: req.user
    });
});

router.post("/logout", (req, res) => {
    res.clearCookie("token");
    res.json({ message: "Logged out successfully" });
});

module.exports = router;
