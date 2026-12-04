

const { body } = require("express-validator");
const validate = require("../middleware/validate");

const createTestDriveValidation = [
    body("carId")
        .notEmpty().withMessage("Car ID is required")
        .isMongoId().withMessage("Invalid Car ID"),

    body("requestedDate")
        .notEmpty().withMessage("Requested date is required")
        .isISO8601().withMessage("Invalid date format"),

    validate
];


module.exports = { createTestDriveValidation };