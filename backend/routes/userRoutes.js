const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");

const {
    authenticateToken,
    requireRole
} = require("../middleware/authMiddleware");

// All user-management routes require Admin login
router.use(authenticateToken);
router.use(requireRole("Admin"));

// GET ALL USERS
router.get("/", userController.getUsers);

// UPDATE USER
router.put("/:id", userController.updateUser);

// DELETE USER
router.delete("/:id", userController.deleteUser);

module.exports = router;