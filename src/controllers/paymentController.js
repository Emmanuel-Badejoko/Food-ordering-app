const mongoose = require ('mongoose');
const axios = require('axios');
const Order = require('../models/Order');
const crypto = require ('crypto');


const initializePayment = async (req, res) => {
    try {
        const { orderId } = req.body;

        if (!mongoose.isValidObjectId(orderId)) {
    return res.status(400).json({
        success: false,
        message: 'Valid order ID is required'
    });
}



        const order = await Order.findById(orderId);


        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }


        if (order.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'You cannot pay for this order'
            });
        }
        if (order.paymentStatus === 'paid') {
    return res.status(400).json({
        success: false,
        message: 'This order has already been paid for'
    });
}



        const response = await axios.post(
            'https://api.paystack.co/transaction/initialize',
            {
                email: req.user.email,
                amount: Math.round(order.totalAmount * 100),
                metadata: {
                    orderId: order._id.toString()
                }
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );


        return res.status(200).json({
            success: true,
            message: 'Payment initialized successfully',
            data: response.data.data
        });


    } catch (error) {
        console.error(
            'Payment initialization failed:',
            error.response?.data || error.message
        );


        return res.status(500).json({
            success: false,
            message: 'Unable to initialize payment'
        });
    }
};

const verifyPayment = async (req, res) => {
    try {
        const { reference, orderId } = req.body;


        if (!reference || !orderId || !mongoose.isValidObjectId(orderId)) {
            return res.status(400).json({
                success: false,
                message: 'Valid payment reference and order ID are required'
            });
        }


        const order = await Order.findById(orderId);


        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }


        if (order.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });
        }


        const response = await axios.get(
            `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
            {
                headers: {
                    Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`
                }
            }
        );


        const payment = response.data.data;

        if (
            payment.reference !== reference ||
            payment.status !== 'success' ||
            payment.amount !== Math.round(order.totalAmount * 100) ||
            payment.currency !== 'NGN' ||
            payment.metadata?.orderId !== order._id.toString()
        ) {
            return res.status(400).json({
                success: false,
                message: 'Payment verification failed'
            });
        }


        order.paymentStatus = 'paid';
        order.paymentReference = reference;
        order.paidAt = new Date();


        await order.save();


        return res.status(200).json({
            success: true,
            message: 'Payment verified successfully',
            data: order
        });


    } catch (error) {
        console.error('Payment verification failed:', error.response?.data || error.message);


        return res.status(500).json({
            success: false,
            message: 'Unable to verify payment'
        });
    }
};

const paystackWebhook = async (req, res) => {
    try {
        const signature = req.headers['x-paystack-signature'];


        if (!signature || !req.rawBody) {
            return res.status(400).send('Invalid webhook request');
        }


        const expectedSignature = crypto
            .createHmac('sha512', process.env.PAYSTACK_SECRET_KEY)
            .update(req.rawBody)
            .digest('hex');


        const signatureBuffer = Buffer.from(signature, 'hex');
        const expectedBuffer = Buffer.from(expectedSignature, 'hex');


        if (
            signatureBuffer.length !== expectedBuffer.length ||
            !crypto.timingSafeEqual(signatureBuffer, expectedBuffer)
        ) {
            return res.status(401).send('Invalid signature');
        }


        const event = req.body;


        if (event.event !== 'charge.success') {
            return res.sendStatus(200);
        }


        const payment = event.data;
        const orderId = payment.metadata?.orderId;

        if (
    !orderId ||
    !mongoose.isValidObjectId(orderId) ||
    !payment.reference ||
    payment.status !== 'success'
) {
    return res.sendStatus(200);
}



        // if (!orderId || payment.status !== 'success') {
        //     return res.sendStatus(200);
        // }


        const order = await Order.findById(orderId);


        if (!order) {
            return res.sendStatus(200);
        }


        if (
            payment.amount !== Math.round(order.totalAmount * 100) ||
            payment.currency !== 'NGN'
        ) {
            return res.sendStatus(200);
        }


        if (order.paymentStatus === 'paid') {
            return res.sendStatus(200);
        }


        order.paymentStatus = 'paid';
        order.paymentReference = payment.reference;
        order.paidAt = new Date();


        await order.save();


        return res.sendStatus(200);


    } catch (error) {
        console.error('Paystack webhook error:', error.message);
        return res.sendStatus(500);
    }
};



module.exports = { initializePayment, verifyPayment, paystackWebhook };
