const express = require("express")
const authController = require("../controllers/auth.controller")
const asyncHandler = require("../utils/asyncHandler")
const auth = require("../middleware/auth")
const { signupValidation , loginValidation } = require("../validation/auth.validation")
const router = express.Router()


router.post("/signup", signupValidation, asyncHandler(authController.signUp))

router.post("/login",loginValidation, asyncHandler(authController.login))

router.post("/logout ", auth, asyncHandler(authController.logout))

router.get("/profile", auth, asyncHandler(authController.me))

router.put("/profile", auth, asyncHandler(authController.updateProfile))

router.put("/refresh-token", asyncHandler(authController.refreshToken))

module.exports = router