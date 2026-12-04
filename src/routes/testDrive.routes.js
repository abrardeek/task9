const express=require("express")
const testDriveController=require("../controllers/testDrive.controller");
const {createTestDriveValidation}=require("../validation/testDrive.validation")
const asyncHandler = require("../utils/asyncHandler");
const authRole = require("../middleware/role");
const router=express.Router()
router.post('/',authRole("user"),createTestDriveValidation, asyncHandler(testDriveController.bookTestDrive));
router.get('/my',authRole("user"), asyncHandler(testDriveController.getMyTestDrives));
router.get('/',authRole("admin"), asyncHandler(testDriveController.getAllTestDrives));
router.patch('/:id/status',authRole("admin"), asyncHandler(testDriveController.updateTestDriveStatus));
module.exports=router
