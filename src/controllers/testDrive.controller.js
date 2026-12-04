const TestDrive = require("../models/TestDrive")
const collection = require("../utils/collection")
const Enum = require("../constants/enums")
class testDriveController {
   bookTestDrive = async (req, res) => {
    const { carId, requestedDate } = req.body;
    const userId = req._user._id;

    const requestedDate1 = new Date(requestedDate);

    if (isNaN(requestedDate1.getTime()) || requestedDate1 <= new Date()) {
        return res.status(400).json(
            collection.error("Invalid date. Date must be in the future")
        );
    }

    const year = requestedDate1.getFullYear();
    const month = requestedDate1.getMonth();
    const day = requestedDate1.getDate();

    const cars = await TestDrive.find({ carId });

    const testDrives = cars.filter(car => {
        const booking = new Date(car.requestedDate);

        return (
            booking.getFullYear() === year &&
            booking.getMonth() === month &&
            booking.getDate() === day
        );
    });

    for (const testDrive of testDrives) {
        const oldDate = new Date(testDrive.requestedDate);

        const difference = Math.abs(requestedDate1 - oldDate);
        const oneHour = 60 * 60 * 1000;

        if (difference < oneHour) {
            return res.status(400).json(
                collection.error("This time is already booked")
            );
        }
    }

    const newTestDrive = await TestDrive.create({
        userId,
        carId,
        requestedDate: requestedDate1
    });

    return res.status(201).json(
        collection.success("Test drive booked successfully", newTestDrive)
    );
};
    getMyTestDrives = async (req, res) => {
        const userId = req._user._id;
        const testDrive = await TestDrive.find({ userId }).populate("carId");
        if (testDrive.length === 0) {
            return res.status(404).json(collection.error("You don't have any test drive bookings yet"))
        }
        res.status(200).json(collection.success("These are your test drive requests", testDrive))

    }
    getAllTestDrives = async (req, res) => {
        const testDrive = await TestDrive.find().populate("carId").populate("userId")
        if (testDrive.length === 0) {
            return res.status(404).json(
                collection.error("No test drive requests found"))
        }
        res.status(200).json(collection.success("Here are all test drive requests", testDrive))
    }

    updateTestDriveStatus = async (req, res) => {
        const id = req.params.id;
        const { status } = req.body;
        const testDrive = await TestDrive.findById(id);
        if (!testDrive) return res.status(404).json(collection.error("Test drive request not found"))
        const allowedStatus = Enum.STATUS;
        if (!(allowedStatus.includes(status))) return res.status(400).json(collection.error("Invalid status"))
        testDrive.status = status
        await testDrive.save();
        res.status(200).json(collection.success("Test drive status updated successfully", testDrive))

    }
}
module.exports = new testDriveController()