const { body } = require("express-validator");
const validate = require("../middleware/validate");

const signupValidation = [
   
    body("name")
        .not().isEmpty().withMessage("Name is required")
        .isString().withMessage("Name must be string"),

        
        body("email")
        .not().isEmpty().withMessage("email is required")
        .isEmail().withMessage("Invalid Email"),
        
        body("password")
        .not().isEmpty().withMessage("password is required")
        .isStrongPassword().withMessage("Weak password"),
        
   
    validate
];
const loginValidation = [

    body("email")
        .not().isEmpty().withMessage("Email is required")
        .isEmail().withMessage("Invalid Email"),

    body("password")
        .not().isEmpty().withMessage("Password is required"),

    validate
];



module.exports = {
    signupValidation,
     loginValidation
}