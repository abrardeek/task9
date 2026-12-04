const express = require("express")
const carsController = require("../controllers/cars.controller")
const asyncHandler = require("../utils/asyncHandler")
const {carValidation,updateCarValidation}=require("../validation/car.validation")
const authRole=require("../middleware/role")
const router=express.Router()


router.get("/" ,asyncHandler(carsController.getAllCars))

router.get("/featured", asyncHandler(carsController.getFeaturedCars));

router.get("/:id", asyncHandler(carsController.getCarById));

router.post("/",authRole("admin"),carValidation, asyncHandler(carsController.createCar));

router.put("/:id",authRole("admin"),updateCarValidation, asyncHandler(carsController.updateCar));

router.delete("/:id",authRole("admin"), asyncHandler(carsController.deleteCar));

router.patch("/:id/availability",authRole("admin"), asyncHandler(carsController.updateCarAvailability));

module.exports=router