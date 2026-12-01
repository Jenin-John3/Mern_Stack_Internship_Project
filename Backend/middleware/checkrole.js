const ALLOWED_ROLES = ["student", "faculty"];

const checkrole = (req, res, next) => {
    if (!req.body) {
        return res.status(400).json({ message: "Request body is missing" });
    }

    const rawRole = req.body.role;

    if (typeof rawRole !== "string" || !rawRole.trim()) {
        return res.status(400).json({ message: "Role is required" });
    }

    const role = rawRole.trim().toLowerCase();

    if (!ALLOWED_ROLES.includes(role)) {
        return res.status(403).json({
            message: "Access denied: only student and faculty roles are allowed"
        });
    }

    req.body.role = role;
    next();
};

module.exports = checkrole;
