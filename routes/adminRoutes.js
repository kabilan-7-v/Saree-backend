const express = require("express");
const {
  addAdminUser,
  updateAdminUser,
  loginAdminUser,
  getUserById,
  getAdminUsers,
  verifyPassword,
} = require("../controllers/AdminController");

const router = express.Router();

router.post("/add", addAdminUser);
router.post("/login", loginAdminUser);
router.put("/edit/:id", updateAdminUser);
router.get("/getallusers", getAdminUsers);
router.get("/getuser/:id", getUserById);
router.post("/verify-password", verifyPassword);

module.exports = router;
