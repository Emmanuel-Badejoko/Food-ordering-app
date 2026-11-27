const mongoose = require('mongoose');
const Food = require('../models/Food');

const isNonEmptyString = (value) => typeof value === 'string' && value.trim().length > 0;
const isValidFoodId = (id) => mongoose.isValidObjectId(id);

const createFood = async (req, res) => {
    try {
        const body = req.body || {};
        const { name, description, price, category } = body;
        const image = body.image === undefined ? '' : body.image;

        if (
            !isNonEmptyString(name) ||
            !isNonEmptyString(description) ||
            !isNonEmptyString(category) ||
            typeof price !== 'number' ||
            !Number.isFinite(price) ||
            price < 0 ||
            typeof image !== 'string'
        ) {
            return res.status(400).json({
                success: false,
                message: 'Provide a name, description, non-negative price, and category; image must be a string',
            });
        }

        const food = await Food.create({
            name: name.trim(),
            description: description.trim(),
            price,
            image,
            category: category.trim(),
        });

        return res.status(201).json({ success: true, data: food });
    } catch (error) {
        console.error('Error creating food item:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

const getFoods = async (req, res) => {
    try {
        const foods = await Food.find({ isAvailable: true });
        return res.status(200).json({ success: true, count: foods.length, data: foods });
    } catch (error) {
        console.error('Error retrieving food items:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

const getFoodById = async (req, res) => {
    try {
        if (!isValidFoodId(req.params.id)) {
            return res.status(400).json({ success: false, message: 'Invalid food item ID' });
        }

        const food = await Food.findById(req.params.id);
        if (!food) {
            return res.status(404).json({ success: false, message: 'Food item not found' });
        }

        return res.status(200).json({ success: true, data: food });
    } catch (error) {
        console.error('Error retrieving food item:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

const updateFood = async (req, res) => {
    try {
        if (!isValidFoodId(req.params.id)) {
            return res.status(400).json({ success: false, message: 'Invalid food item ID' });
        }

        const body = req.body;
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            return res.status(400).json({ success: false, message: 'Provide valid food item fields to update' });
        }

        const allowedFields = ['name', 'description', 'price', 'image', 'category', 'isAvailable'];
        const unsupportedFields = Object.keys(body).filter((field) => !allowedFields.includes(field));
        if (unsupportedFields.length > 0 || Object.keys(body).length === 0) {
            return res.status(400).json({ success: false, message: 'Provide only supported food item fields' });
        }

        const updates = {};
        for (const field of ['name', 'description', 'category']) {
            if (Object.prototype.hasOwnProperty.call(body, field)) {
                if (!isNonEmptyString(body[field])) {
                    return res.status(400).json({ success: false, message: `${field} must be a non-empty string` });
                }
                updates[field] = body[field].trim();
            }
        }

        if (Object.prototype.hasOwnProperty.call(body, 'price')) {
            if (typeof body.price !== 'number' || !Number.isFinite(body.price) || body.price < 0) {
                return res.status(400).json({ success: false, message: 'Price must be a non-negative number' });
            }
            updates.price = body.price;
        }

        if (Object.prototype.hasOwnProperty.call(body, 'image')) {
            if (typeof body.image !== 'string') {
                return res.status(400).json({ success: false, message: 'Image must be a string' });
            }
            updates.image = body.image;
        }

        if (Object.prototype.hasOwnProperty.call(body, 'isAvailable')) {
            if (typeof body.isAvailable !== 'boolean') {
                return res.status(400).json({ success: false, message: 'Availability must be a boolean' });
            }
            updates.isAvailable = body.isAvailable;
        }

        const food = await Food.findByIdAndUpdate(req.params.id, updates, {
            new: true,
            runValidators: true,
        });
        if (!food) {
            return res.status(404).json({ success: false, message: 'Food item not found' });
        }

        return res.status(200).json({ success: true, data: food });
    } catch (error) {
        console.error('Error updating food item:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

const deleteFood = async (req, res) => {
    try {
        if (!isValidFoodId(req.params.id)) {
            return res.status(400).json({ success: false, message: 'Invalid food item ID' });
        }

        const food = await Food.findByIdAndDelete(req.params.id);
        if (!food) {
            return res.status(404).json({ success: false, message: 'Food item not found' });
        }

        return res.status(200).json({ success: true, message: 'Food item deleted successfully' });
    } catch (error) {
        console.error('Error deleting food item:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

module.exports = { createFood, getFoods, getFoodById, updateFood, deleteFood };
