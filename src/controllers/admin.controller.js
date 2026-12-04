
const Car = require("../models/Car")
const TestDrive = require("../models/TestDrive")
const User = require("../models/User")
const collection = require("../utils/collection")

class adminController{
getAdminStats=async(req,res)=>{
const avaliabeCar= await Car.countDocuments({isAvailable:true})
const soldCar= await Car.countDocuments({isAvailable:false})
const numberOfUser=await User.countDocuments()
const pendingOrders=await TestDrive.countDocuments({status:"Pending"})
const data={
    avaliabeCar:avaliabeCar,
    soldCar:soldCar,
    numberOfUser:numberOfUser,
    pendingOrders:pendingOrders
}
res.status(200).json(collection.success("Operation completed successfully!",data))
}

getAllUsers=async(req,res)=>{
const user=await User.find().select("-password")
res.status(200).json(collection.success("Users retrieved successfully",user))
}
}
module.exports=new adminController()