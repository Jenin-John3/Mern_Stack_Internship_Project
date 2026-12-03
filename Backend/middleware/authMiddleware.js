const jwt = require("jsonwebtoken");

function getTokenFromCookie(req) {
    const cookieHeader = req.headers.cookie;
    if (!cookieHeader) {
        return null;
    }

    const cookies = cookieHeader.split(";");
    for (let i = 0; i < cookies.length; i++) {
        const parts = cookies[i].trim().split("=");
        if (parts[0] === "token") {
            return decodeURIComponent(parts.slice(1).join("="));
        }
    }

    return null;
}

function verifyToken(req, res, next) {
    const token = getTokenFromCookie(req);

    if (!token) {
        return res.status(401).json({ message: "No token found. Please login first." });
    }

    try {
        const secret = process.env.JWT_SECRET || "mysecretkey123";
        const decoded = jwt.verify(token, secret);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token." });
    }
}

function allowRoles(...roles) {
    return function (req, res, next) {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ message: "Access denied. You do not have permission." });
        }
        next();
    };
}

module.exports = { verifyToken, allowRoles };
