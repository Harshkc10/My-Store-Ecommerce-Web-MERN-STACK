const express = require("express");
const router = express.Router();
const {
  registerUser,
  getUserById,
  loginUser,
} = require("../controller/user_Controller");
const authMiddleware = require("../MiddleWare/AuthMiddleware");
const { updateRole } = require("../controller/user_Controller");

router.post("/register", registerUser);
router.get("/profile", authMiddleware, getUserById);
router.post("/login", loginUser);
router.put("/role", authMiddleware, updateRole);

module.exports = router;
