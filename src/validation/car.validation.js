
const { body } = require("express-validator");
const validate = require("../middleware/validate");
const Enums = require("../constants/enums");

const carValidation = [

    body("brand")
        .notEmpty().withMessage("Brand is required")
        .isString().withMessage("Brand must be a string")
        .trim(),

    body("model")
        .notEmpty().withMessage("Model is required")
        .isString().withMessage("Model must be a string")
        .trim(),

    body("year")
        .notEmpty().withMessage("Year is required")
        .isInt({ min: 1990 })
        .withMessage("Year must be a number greater than or equal to 1990"),

    body("price")
        .notEmpty().withMessage("Price is required")
        .isFloat({ min: 0 })
        .withMessage("Price must be a positive number"),

    body("mileage")
        .notEmpty().withMessage("Mileage is required")
        .isFloat({ min: 0 })
        .withMessage("Mileage must be a positive number"),

    body("fuelType")
        .optional()
        .isIn(Enums.FUELTYPE)
        .withMessage("Invalid fuel type"),

    body("transmission")
        .optional()
        .isIn(Enums.TRANSMISSION)
        .withMessage("Invalid transmission type"),

    body("condition")
        .optional()
        .isIn(Enums.CONDITION)
        .withMessage("Invalid car condition"),

    body("color")
        .optional()
        .isString().withMessage("Color must be a string")
        .trim(),

    body("isAvailable")
        .optional()
        .isBoolean().withMessage("isAvailable must be a boolean"),

    body("isFeatured")
        .optional()
        .isBoolean().withMessage("isFeatured must be a boolean"),

    body("images")
        .optional()
        .isArray().withMessage("Images must be an array"),

    body("images.*")
        .optional()
        .isString().withMessage("Each image must be a string"),

    body("description")
        .optional()
        .isString().withMessage("Description must be a string"),

    body("specifications.engine")
        .notEmpty().withMessage("Engine is required")
        .isString().withMessage("Engine must be a string"),

    body("specifications.horsepower")
        .optional()
        .isInt({ min: 0 })
        .withMessage("Horsepower must be a positive number"),

    body("specifications.seats")
        .optional()
        .isInt({ min: 1 })
        .withMessage("Seats must be at least 1"),

    validate
];

const updateCarValidation = [

    body("price")
        .optional()
        .isFloat({ min: 0 }).withMessage("Price must be positive"),

    body("specifications.engine")
        .optional()
        .notEmpty().withMessage("Engine is required")
        .isString().withMessage("Engine must be string"),

    body("specifications.horsepower")
        .optional()
        .isInt({ min: 1 }).withMessage("Horsepower must be positive"),

    body("specifications.seats")
        .optional()
        .isInt({ min: 1 }).withMessage("Seats must be a positive number"),

    validate
];


module.exports = {
    carValidation,
    updateCarValidation
};
