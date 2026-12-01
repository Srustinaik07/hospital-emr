const jwt = require("jsonwebtoken");

// VERIFY LOGIN TOKEN
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    const token = authHeader?.startsWith("Bearer ")
        ? authHeader.slice(7)
        : authHeader;

    if (!token) {
        return res.status(401).json({
            message: "Access denied. Login required."
        });
    }

    if (!process.env.JWT_SECRET) {
        return res.status(500).json({
            message: "Authentication configuration missing."
        });
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );

        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token."
        });
    }
};


// CHECK USER ROLE
const requireRole = (...allowedRoles) => {
    return (req, res, next) => {

        if (!req.user) {
            return res.status(401).json({
                message: "Login required."
            });
        }

        const role = String(
            req.user.role_name || ""
        ).toLowerCase();

        const allowed = allowedRoles.map(
            item => item.toLowerCase()
        );

        if (!allowed.includes(role)) {
            return res.status(403).json({
                message: "You are not authorized."
            });
        }

        next();
    };
};

module.exports = {
    authenticateToken,
    requireRole
};