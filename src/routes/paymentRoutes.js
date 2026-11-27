const express = require('express');
const { 
    initializePayment,
    verifyPayment,
    paystackWebhook,
 } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');


const router = express.Router();


/**
 * @swagger
 * /api/payments/initialize:
 *   post:
 *     summary: Initialize payment for an order
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orderId
 *             properties:
 *               orderId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Payment initialized successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Order not found
 */

router.post('/initialize', protect, initializePayment);
/**
 * @swagger
 * /api/payments/verify:
 *   post:
 *     summary: Verify a Paystack payment
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - reference
 *               - orderId
 *             properties:
 *               reference:
 *                 type: string
 *               orderId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Payment verified successfully
 *       400:
 *         description: Payment verification failed
 *       404:
 *         description: Order not found
 */

router.post('/verify', protect, verifyPayment);

router.post('/webhook', paystackWebhook);


module.exports = router;
