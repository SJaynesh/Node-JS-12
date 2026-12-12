const { body } = require('express-validator');

let registrationValidation = [
    body('name')
        .notEmpty().withMessage("Name is required..")
        .isLength({ min: 3, max: 20 }).withMessage("Name must be between 3 and 20 characters"),

    body('username')
        .notEmpty().withMessage("Username is required..")
        .isLength({ min: 3, max: 10 }).withMessage("User must be between 3 and 10 characters"),

    body('email')
        .isEmail().withMessage('Please enter a valid email address')
        .normalizeEmail(),

    body('password')
        .trim() // Best practice: trim at the top
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
        .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter')
        .matches(/[a-z]/).withMessage('Password must contain at least one lowercase letter')
        .matches(/\d/).withMessage('Password must contain at least one digit')
        .matches(/[@$!%*?&#]/).withMessage('Password must contain at least one special character'),

    body('phone')
        .trim()
        .notEmpty().withMessage('Phone number is required')
        .isMobilePhone('en-IN').withMessage('Please enter a valid Indian mobile number'),

    body('bio')
        .notEmpty().withMessage("Bio is required..")
        .isLength({ min: 10, max: 25 }).withMessage("Bio must be between 10 and 25 characters"),
];


let loginValidation = [

    body('email')
        .isEmail().withMessage('Please enter a valid email address')
        .normalizeEmail(),

    body('password')
        .trim() // Best practice: trim at the top
        .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
        .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter')
        .matches(/[a-z]/).withMessage('Password must contain at least one lowercase letter')
        .matches(/\d/).withMessage('Password must contain at least one digit')
        .matches(/[@$!%*?&#]/).withMessage('Password must contain at least one special character'),

];

let forgotPasswordValidation = [

    body('email')
        .isEmail().withMessage('Please enter a valid email address')
        .normalizeEmail(),

];

module.exports = {
    registrationValidation,
    loginValidation,
    forgotPasswordValidation
};