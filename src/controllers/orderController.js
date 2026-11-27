const mongoose = require('mongoose');
const Cart = require('../models/cart');
const Order = require('../models/Order');

const placeOrder = async (req, res) => {
    try {
        if (
    !req.body.deliveryAddress ||
    typeof req.body.deliveryAddress !== 'string' ||
    !req.body.deliveryAddress.trim()
) {
    return res.status(400).json({
        success: false,
        message: 'A valid delivery address is required'
    });
}

        const cart = await Cart.findOne({ user: req.user._id }).populate('items.food');
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ success: false, message: 'Cart is empty' });
        }

        const unavailableItem = cart.items.find((item) => !item.food || !item.food.isAvailable);
        if (unavailableItem) {
            return res.status(400).json({ success: false, message: 'One or more cart items are unavailable' });
        }

        const items = cart.items.map((item) => ({
            food: item.food._id,
            name: item.food.name,
            price: item.food.price,
            quantity: item.quantity,
        }));
        const totalAmount = items.reduce((total, item) => total + item.price * item.quantity, 0);

        const order = await Order.create({
            user: req.user._id,
            items,
            totalAmount,
            deliveryAddress: req.body.deliveryAddress,
        });

        cart.items = [];
        await cart.save();

        return res.status(201).json({ success: true, data: order });
    } catch (error) {
        console.error('Error placing order:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
        return res.status(200).json({ success: true, count: orders.length, data: orders });
    } catch (error) {
        console.error('Error retrieving orders:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

const getOrderById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ success: false, message: 'Invalid order ID' });
        }

        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }
        if (req.user.role !== 'admin' && order.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ success: false, message: 'Access denied' });
        }

        return res.status(200).json({ success: true, data: order });
    } catch (error) {
        console.error('Error retrieving order:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
        return res.status(200).json({ success: true, count: orders.length, data: orders });
    } catch (error) {
        console.error('Error retrieving all orders:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

const updateOrderStatus = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ success: false, message: 'Invalid order ID' });
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true, runValidators: true }
        );
        if (!order) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }

        return res.status(200).json({ success: true, data: order });
    } catch (error) {
        console.error('Error updating order status:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
};

module.exports = {
    placeOrder,
    getMyOrders,
    getOrderById,
    getAllOrders,
    updateOrderStatus,
};