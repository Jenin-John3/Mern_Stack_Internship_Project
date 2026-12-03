const express = require("express");
const cors = require("cors");
const router = express.Router();

router.get("/set-cookie", (req, res) => {
    res.cookie("username", "monish", { maxAge: 60000 });
    res.json({ message: "Cookie is saved" });
});

router.get("/read-cookie", (req, res) => {
    const cookie = req.headers.cookie;
    if (!cookie) {
        return res.json({ message: "No cookie found" });
    }
    res.json({ cookie: cookie });
});

router.get("/delete-cookie", (req, res) => {
    res.clearCookie("username");
    res.json({ message: "Cookie is deleted" });
});

if (require.main === module) {
    const app = express();
    app.use(cors({ origin: true, credentials: true }));
    app.use("/", router);
    app.listen(5000, () => {
        console.log("Cookie server running on http://localhost:5000");
    });
}

module.exports = router;
