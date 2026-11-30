
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

exports.login = (req, res) => {
    const { email, password } = req.body || {};

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and password are required"
        });
    }

    if (!process.env.JWT_SECRET) {
        return res.status(500).json({
            message: "Authentication configuration missing"
        });
    }

    const sql = `
        SELECT
            u.user_id,
            u.full_name,
            u.email,
            u.password_hash,
            u.role_id,
            r.role_name
        FROM users u
        JOIN roles r ON u.role_id = r.role_id
        WHERE u.email = ?
        LIMIT 1
    `;

    db.query(sql, [email.trim().toLowerCase()], async (err, rows) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Database error"
            });
        }

        if (rows.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const account = rows[0];

        try {
            const valid = await bcrypt.compare(
                password,
                account.password_hash
            );

            if (!valid) {
                return res.status(401).json({
                    message: "Invalid email or password"
                });
            }

            const token = jwt.sign(
                {
                    user_id: account.user_id,
                    role_id: account.role_id,
                    role_name: account.role_name
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "8h",
                    algorithm: "HS256"
                }
            );

            res.json({
                message: "Login successful",
                token,
                user: {
                    user_id: account.user_id,
                    full_name: account.full_name,
                    name: account.full_name,
                    email: account.email,
                    role_id: account.role_id,
                    role_name: account.role_name,
                    role: account.role_name
                }
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Login failed"
            });
        }
    });
};
