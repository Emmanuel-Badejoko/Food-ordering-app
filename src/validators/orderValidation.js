const { body, param } = require('express-validator');

const placeOrderValidation = [
    body('deliveryAddress')
        .trim()
        .notEmpty()
        .withMessage('Delivery address is required')
];

const orderIdValidation = [
    param('id')
        .isMongoId()
        .withMessage('Please provide a valid order ID')
];

const updateOrderStatusValidation = [
    param('id')
        .isMongoId()
        .withMessage('Please provide a valid order ID'),

    body('status')
        .isIn([
            'pending',
            'confirmed',
            'out for delivery',
            'delivered',
            'cancelled'
        ])
        .withMessage('Invalid order status')
];

module.exports = {
    placeOrderValidation,
    orderIdValidation,
    updateOrderStatusValidation
};
