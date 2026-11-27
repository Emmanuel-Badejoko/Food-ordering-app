const mongoose = require('mongoose');


const orderSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        items: [
            {
                food: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Food',
                    required: true,
                },
                name: {
                    type: String,
                    required: true,
                },
                price: {
                    type: Number,
                    required: true,
                },
                quantity: {
                    type: Number,
                    required: true,
                    min: 1,
                },
            },
        ],
        totalAmount: {
            type: Number,
            required: true,
            min: [0, 'Total amount cannot be negative'],
        },
        status: {
            type: String,
            enum: ['pending', 'confirmed', 'out for delivery', 'delivered', 'cancelled'],
            default: 'pending',
        },
        paymentStatus: {
            type: String,
            enum: ['pending', 'paid', 'failed'],
            default: 'pending',
        },
        paymentReference: {
            type: String,
            default: null,
            unique: true,
            sparse: true,
        },
        paidAt: {
            type: Date,
            default: null,
        },
        deliveryAddress: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);
const Order = mongoose.model('Order', orderSchema);


module.exports = Order;
