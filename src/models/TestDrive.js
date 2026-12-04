const mongoose = require("mongoose")
const Enums = require("../constants/enums")
const testDriveSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true
    },
    carId: {
        type: mongoose.Types.ObjectId,
        ref: "Car",
        required: true,
    },
    requestedDate: {
        type: Date,
        required: true

    },
    status: {
        type: String,
        enum: Enums.STATUS,
        default: 'Pending'
    },
    notes: {
        type: String,
    }


}, { timestamps: true })
const TestDrive = mongoose.model("TestDrive", testDriveSchema)
module.exports = TestDrive