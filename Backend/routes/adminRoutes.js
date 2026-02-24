const express = require("express");
const router = express.Router();

const { getDashboardStats } = require("../Controller/adminController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.get("/dashboard", authMiddleware, adminMiddleware, getDashboardStats);

module.exports = router;
