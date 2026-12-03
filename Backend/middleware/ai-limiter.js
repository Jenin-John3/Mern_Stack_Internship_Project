const requestCounts = {};

const WINDOW_TIME = 60 * 1000;
const MAX_REQUESTS = 5;

const aiLimiter = (req, res, next) => {
    const userIp = req.ip || "unknown";
    const currentTime = Date.now();

    if (!requestCounts[userIp]) {
        requestCounts[userIp] = {
            count: 1,
            startTime: currentTime
        };
        return next();
    }

    const timePassed = currentTime - requestCounts[userIp].startTime;

    if (timePassed > WINDOW_TIME) {
        requestCounts[userIp] = {
            count: 1,
            startTime: currentTime
        };
        return next();
    }

    if (requestCounts[userIp].count >= MAX_REQUESTS) {
        return res.status(429).json({
            message: "Too many AI requests. Please try again after 1 minute."
        });
    }

    requestCounts[userIp].count += 1;
    next();
};

module.exports = aiLimiter;
