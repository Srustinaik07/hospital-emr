
const db = require("../config/db");

// GET ALL USERS
exports.getUsers = (req, res) => {

    const sql = `
        SELECT
            u.user_id,
            u.full_name,
            u.email,
            u.role_id,
            r.role_name
        FROM users u
        JOIN roles r ON u.role_id = r.role_id
        ORDER BY u.user_id
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.error(err);

            return res.status(500).json({
                message: "Error fetching users"
            });
        }

        res.json(results);
    });
};


// UPDATE USER
exports.updateUser = (req, res) => {

    const { full_name, email, role_id } = req.body;

    const id = Number(req.params.id);
    const selectedRole = Number(role_id);

    if (
        !Number.isInteger(id) ||
        id < 1 ||
        !full_name?.trim() ||
        !email?.trim() ||
        !Number.isInteger(selectedRole) ||
        selectedRole < 1
    ) {
        return res.status(400).json({
            message: "Invalid user details"
        });
    }

    const sql = `
        UPDATE users
        SET full_name = ?,
            email = ?,
            role_id = ?
        WHERE user_id = ?
    `;

    db.query(
        sql,
        [
            full_name.trim(),
            email.trim().toLowerCase(),
            selectedRole,
            id
        ],
        (err, result) => {

            if (err) {
                if (err.code === "ER_DUP_ENTRY") {
                    return res.status(409).json({
                        message: "Email already exists"
                    });
                }

                console.error(err);

                return res.status(500).json({
                    message: "Error updating user"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            res.json({
                message: "User updated successfully"
            });
        }
    );
};


// DELETE USER
exports.deleteUser = (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            message: "Invalid user ID"
        });
    }

    // Prevent deleting the currently logged-in account
    if (id === Number(req.user.user_id)) {
        return res.status(400).json({
            message: "You cannot delete your own account"
        });
    }

    // Prevent deleting the last administrator
    const checkSql = `
        SELECT
            u.role_id,
            (
                SELECT COUNT(*)
                FROM users
                WHERE role_id = 1
            ) AS admin_count
        FROM users u
        WHERE u.user_id = ?
    `;

    db.query(checkSql, [id], (err, rows) => {

        if (err) {
            return res.status(500).json({
                message: "Error checking user"
            });
        }

        if (rows.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (rows[0].role_id === 1 &&
            rows[0].admin_count <= 1) {
            return res.status(409).json({
                message: "Cannot delete the last administrator"
            });
        }

        db.query(
            "DELETE FROM users WHERE user_id = ?",
            [id],
            (deleteErr, result) => {

                if (deleteErr) {
                    return res.status(500).json({
                        message: "Error deleting user"
                    });
                }

                res.json({
                    message: "User deleted successfully"
                });
            }
        );
    });
};
