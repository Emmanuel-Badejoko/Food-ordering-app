const { body } = require('express-validator');
const foodValidation = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Food name is required'),
    body('description')
        .trim()
        .notEmpty()
        .withMessage('Food description is required'),
    body('price')
        .isFloat({ min : 1 })
        .withMessage('Food price is required'),
    body('category')
        .trim()
        .notEmpty()
        .withMessage('Food category is required'),
    body('isAvailable')
        .isBoolean()
        .withMessage('Food availability status is required')
];

module.exports = foodValidation;    

