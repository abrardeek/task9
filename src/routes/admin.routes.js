const express = require("express");
const adminController = require("../controllers/admin.controller");
const asyncHandler = require("../utils/asyncHandler");
const authRole=require("../middleware/role")
const router = express.Router();

router.get("/stats",authRole("admin"),asyncHandler(adminController.getAdminStats));
router.get("/users",authRole("admin"),asyncHandler(adminController.getAllUsers));

module.exports = router;