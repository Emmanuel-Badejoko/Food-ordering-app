const mongoose = require('mongoose');
const Cart = require('../models/cart');
const Food = require('../models/Food');

const isValidFoodId = (foodId) => mongoose.isValidObjectId(foodId);

const addToCart = async (req, res) => {
    try {
        const body = req.body || {};
        const { foodId, quantity = 1 } = body;

        if (!isValidFoodId(foodId) || !Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: 'A valid food ID and positive whole-number quantity are required',
            });
        }

        const food = await Food.findOne({ _id: foodId, isAvailable: true });
        if (!food) {
            return res.status(404).json({ success: false, message: 'Food item not found or unavailable' });
        }

        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            cart = await Cart.create({ user: req.user._id, items: [{ food: foodId, quantity }] });
        } else {
            const existingItem = cart.items.find((item) => item.food.toString() === foodId);
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                cart.items.push({ food: foodId, quantity });
            }
            await cart.save();
        }

        return res.status(200).json({ success: true, message: 'Item added to cart', cart });
    } catch (error) {
        console.error('Error adding item to cart:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user._id }).populate('items.food');
        return res.status(200).json({ success: true, cart });
    } catch (error) {
        console.error('Error retrieving cart:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

const updateCartItem = async (req, res) => {
    try {
        const { foodId } = req.params;
        const quantity = req.body && req.body.quantity;

        if (!isValidFoodId(foodId) || !Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: 'A valid food ID and positive whole-number quantity are required',
            });
        }

        const cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            return res.status(404).json({ success: false, message: 'Cart not found' });
        }

        const item = cart.items.find((cartItem) => cartItem.food.toString() === foodId);
        if (!item) {
            return res.status(404).json({ success: false, message: 'Item not found in cart' });
        }

        item.quantity = quantity;
        await cart.save();
        return res.status(200).json({ success: true, message: 'Cart item updated', cart });
    } catch (error) {
        console.error('Error updating cart item:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

const removeCartItem = async (req, res) => {
    try {
        const { foodId } = req.params;
        if (!isValidFoodId(foodId)) {
            return res.status(400).json({ success: false, message: 'A valid food ID is required' });
        }

        const cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            return res.status(404).json({ success: false, message: 'Cart not found' });
        }

        const itemCount = cart.items.length;
        cart.items = cart.items.filter((item) => item.food.toString() !== foodId);
        if (cart.items.length === itemCount) {
            return res.status(404).json({ success: false, message: 'Item not found in cart' });
        }

        await cart.save();
        return res.status(200).json({ success: true, message: 'Item removed from cart', cart });
    } catch (error) {
        console.error('Error removing item from cart:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

const clearCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            return res.status(404).json({ success: false, message: 'Cart not found' });
        }

        cart.items = [];
        await cart.save();
        return res.status(200).json({ success: true, message: 'Cart cleared', cart });
    } catch (error) {
        console.error('Error clearing cart:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

module.exports = { addToCart, getCart, updateCartItem, removeCartItem, clearCart };
