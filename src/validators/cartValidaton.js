const { body, param } = require('express-validator');

const addToCartValidation = [
    body('foodId')
    .notEmpty()
    .isMongoId()
    .withMessage('Please provide a valid food ID'),

    body('quantity')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Quantity must be a positive whole number')
];

const updateCartValidation = [
    param('foodId')
    .isMongoId()
    .withMessage('Please provide a valid food ID'),
    body('quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be a positive whole number')
];

const removeCartValidation = [
    param('foodId')
    .isMongoId()
    .withMessage('Please provide a valid food ID')
];  

module.exports = {
    addToCartValidation,
    updateCartValidation,
    removeCartValidation
};
