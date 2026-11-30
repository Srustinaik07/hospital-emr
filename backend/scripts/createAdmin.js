
const path = require("path");
const fs = require("fs");
require("dotenv").config({
    path: path.resolve(__dirname, "../.env"),
    override: true,
    quiet: true
});

const bcrypt = require("bcryptjs");
const db = require("../config/db");

async function createAdmin() {
    const name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!name || !email || !password) {
        throw new Error("Admin configuration is missing");
    }

    if (
        password.length < 12 ||
        Buffer.byteLength(password, "utf8") > 72
    ) {
        throw new Error("Admin password must be 12+ characters and no more than 72 bytes");
    }

    const connection = db.promise();

    const [roles] = await connection.query(
        "SELECT role_id FROM roles WHERE role_name = 'Admin'"
    );

    if (roles.length === 0) {
        throw new Error("Admin role not found");
    }

    const roleId = roles[0].role_id;

    const [existing] = await connection.query(
        "SELECT user_id FROM users WHERE email = ?",
        [email]
    );

    if (existing.length > 0) {
        throw new Error("This email is already registered");
    }

    const [admins] = await connection.query(
        "SELECT user_id FROM users WHERE role_id = ? LIMIT 1",
        [roleId]
    );

    if (admins.length > 0) {
        throw new Error("An administrator already exists");
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const [result] = await connection.execute(
        `INSERT INTO users (full_name, email, password_hash, role_id)
         VALUES (?, ?, ?, ?)`,
        [name, email, passwordHash, roleId]
    );

    // Remove the temporary bootstrap password from .env
    const envPath = path.resolve(__dirname, "../.env");
    const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);

    fs.writeFileSync(
        envPath,
        lines.filter(line => !/^\s*ADMIN_PASSWORD\s*=/.test(line)).join("\n") + "\n"
    );

    console.log("Administrator created successfully.");
    console.log("User ID:", result.insertId);
    console.log("Login email:", email);
}

createAdmin()
    .catch(error => {
        console.error("Admin creation failed:", error.message);
        process.exitCode = 1;
    })
    .finally(() => db.end());
