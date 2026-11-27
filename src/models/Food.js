const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Food name is required'],
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'Food description is required'],
            trim: true,
        },
        price: {
            type: Number,
            required: [true, 'Food price is required'],
            min: [0, 'Food price must be a positive number'],
        },
        image: {
            type: String,
            default: ""
        },
        category: {
            type: String,
            required: [true, 'Food category is required'],
            trim: true,
        },
        isAvailable: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);
    const Food = mongoose.model('Food', foodSchema);

module.exports = Food;