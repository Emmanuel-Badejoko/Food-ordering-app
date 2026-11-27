const express = require("express");

const {
    placeOrder,
    getMyOrders,
    getOrderById,
    getAllOrders,
    updateOrderStatus
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

const {
    placeOrderValidation,
    orderIdValidation,
    updateOrderStatusValidation
} = require("../validators/orderValidation");

const validate = require("../middleware/validate");

const router = express.Router();

// Admin routes
/**
 * @swagger
 * /api/orders/admin/all:
 *   get:
 *     summary: Get all customer orders (Admin only)
 *     tags:
 *       - Orders
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All orders retrieved successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 */

router.get("/admin/all", protect, admin, getAllOrders);

// /**
//  * @swagger
//  * /api/orders/admin/{id}/status:
//  *   put:
//  *     summary: Update order status (Admin only)
//  *     tags:
//  *       - Orders
//  *     security:
//  *       - bearerAuth: []
//  *     parameters:
//  *       - in: path
//  *         name: id
//  *         required: true
//  *         schema:
//  *           type: string
//  *     responses:
//  *       200:
//  *         description: Order status updated successfully
//  *       400:
//  *         description: Invalid order status
//  *       401:
//  *         description: Unauthorized
//  *       403:
//  *         description: Admin access required
//  *       404:
//  *         description: Order not found
//  */

/**
 * @swagger
 * /api/orders/admin/{id}/status:
 *   put:
 *     summary: Update order status (Admin only)
 *     tags:
 *       - Orders
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: "65f1a2b3c4d5e6f789012345"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum:
 *                   - pending
 *                   - confirmed
 *                   - out for delivery
 *                   - delivered
 *                   - cancelled
 *                 example: confirmed
 *     responses:
 *       200:
 *         description: Order status updated successfully
 *       400:
 *         description: Invalid order status
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Order not found
 */

router.put(
    "/admin/:id/status",
    protect,
    admin,
    updateOrderStatusValidation,
    validate,
    updateOrderStatus
);

// Customer routes
// /**
//  * @swagger
//  * /api/orders:
//  *   post:
//  *     summary: Place a new order
//  *     tags:
//  *       - Orders
//  *     security:
//  *       - bearerAuth: []
//  *     responses:
//  *       201:
//  *         description: Order placed successfully
//  *       400:
//  *         description: Invalid order details
//  *       401:
//  *         description: Unauthorized
//  */

/**
 * @swagger
 * /api/orders:
 *   post:
 *     summary: Place a new order
 *     tags:
 *       - Orders
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - deliveryAddress
 *             properties:
 *               deliveryAddress:
 *                 type: string
 *                 example: "12 Admiralty Way, Lekki, Lagos"
 *     responses:
 *       201:
 *         description: Order placed successfully
 *       400:
 *         description: Invalid order details
 *       401:
 *         description: Unauthorized
 */

router.post(
    "/",
    protect,
    placeOrderValidation,
    validate,
    placeOrder
);
/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: Get all orders belonging to the logged-in customer
 *     tags:
 *       - Orders
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Customer orders retrieved successfully
 *       401:
 *         description: Unauthorized
 */

router.get("/", protect, getMyOrders);

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Get a specific order by ID
 *     tags:
 *       - Orders
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Order retrieved successfully
 *       400:
 *         description: Invalid order ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Order not found
 */

router.get(
    "/:id",
    protect,
    orderIdValidation,
    validate,
    getOrderById
);

module.exports = router;
