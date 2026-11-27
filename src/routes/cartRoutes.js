const {
    addToCartValidation,
    updateCartValidation,
    removeCartValidation,
} = require("../validators/cartValidaton");
const validate = require("../middleware/validate");
const express = require("express");
const {
    addToCart,
    getCart,
    removeCartItem,
    updateCartItem,
    clearCart,
} = require("../controllers/cartController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

//all cart routes require customer authentication
// /**
//  * @swagger
//  * /api/cart:
//  *   post:
//  *     summary: Add a food item to cart
//  *     tags:
//  *       - Cart
//  *     security:
//  *       - bearerAuth: []
//  *     responses:
//  *       201:
//  *         description: Item added to cart successfully
//  *       400:
//  *         description: Invalid request
//  *       401:
//  *         description: Unauthorized
//  */

/**
 * @swagger
 * /api/cart:
 *   post:
 *     summary: Add a food item to cart
 *     tags:
 *       - Cart
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - foodId
 *             properties:
 *               foodId:
 *                 type: string
 *                 example: "65f1a2b3c4d5e6f789012345"
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *                 example: 2
 *     responses:
 *       201:
 *         description: Item added to cart successfully
 *       400:
 *         description: Invalid food ID or quantity
 *       401:
 *         description: Unauthorized
 */

router.post("/", protect, addToCartValidation, validate, addToCart);
/**
 * @swagger
 * /api/cart:
 *   get:
 *     summary: Get the logged-in user's cart
 *     tags:
 *       - Cart
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Cart retrieved successfully
 *       401:
 *         description: Unauthorized
 */

router.get("/", protect, getCart);
// /**
//  * @swagger
//  * /api/cart/clear:
//  *   delete:
//  *     summary: Clear all items from the logged-in user's cart
//  *     tags:
//  *       - Cart
//  *     security:
//  *       - bearerAuth: []
//  *     responses:
//  *       200:
//  *         description: Cart cleared successfully
//  *       401:
//  *         description: Unauthorized
//  */

/**
 * @swagger
 * /api/cart/clear:
 *   delete:
 *     summary: Clear all items from the logged-in user's cart
 *     tags:
 *       - Cart
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Cart cleared successfully
 *       401:
 *         description: Unauthorized
 */

router.delete("/clear", protect, clearCart);
// /**
//  * @swagger
//  * /api/cart/{foodId}:
//  *   put:
//  *     summary: Update the quantity of a cart item
//  *     tags:
//  *       - Cart
//  *     security:
//  *       - bearerAuth: []
//  *     parameters:
//  *       - in: path
//  *         name: foodId
//  *         required: true
//  *         schema:
//  *           type: string
//  *     responses:
//  *       200:
//  *         description: Cart item updated successfully
//  *       400:
//  *         description: Invalid quantity
//  *       401:
//  *         description: Unauthorized
//  *       404:
//  *         description: Food item not found
//  */

// /**
//  * @swagger
//  * /api/cart:
//  *   post:
//  *     summary: Add a food item to cart
//  *     tags:
//  *       - Cart
//  *     security:
//  *       - bearerAuth: []
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             required:
//  *               - foodId
//  *             properties:
//  *               foodId:
//  *                 type: string
//  *                 example: "65f1a2b3c4d5e6f789012345"
//  *               quantity:
//  *                 type: integer
//  *                 minimum: 1
//  *                 example: 2
//  *     responses:
//  *       201:
//  *         description: Item added to cart successfully
//  *       400:
//  *         description: Invalid food ID or quantity
//  *       401:
//  *         description: Unauthorized
//  */

/**
 * @swagger
 * /api/cart/{foodId}:
 *   put:
 *     summary: Update cart item quantity
 *     tags:
 *       - Cart
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: foodId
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
 *               - quantity
 *             properties:
 *               quantity:
 *                 type: integer
 *                 minimum: 1
 *                 example: 3
 *     responses:
 *       200:
 *         description: Cart item updated successfully
 *       400:
 *         description: Invalid quantity or food ID
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Cart item not found
 */

router.put("/:foodId", protect, updateCartValidation, validate, updateCartItem);
// /**
//  * @swagger
//  * /api/cart/{foodId}:
//  *   delete:
//  *     summary: Remove an item from cart
//  *     tags:
//  *       - Cart
//  *     security:
//  *       - bearerAuth: []
//  *     parameters:
//  *       - in: path
//  *         name: foodId
//  *         required: true
//  *         schema:
//  *           type: string
//  *     responses:
//  *       200:
//  *         description: Item removed successfully
//  *       401:
//  *         description: Unauthorized
//  *       404:
//  *         description: Cart item not found
//  */

/**
 * @swagger
 * /api/cart/{foodId}:
 *   delete:
 *     summary: Remove a food item from cart
 *     tags:
 *       - Cart
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: foodId
 *         required: true
 *         schema:
 *           type: string
 *           example: "65f1a2b3c4d5e6f789012345"
 *     responses:
 *       200:
 *         description: Item removed successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Cart item not found
 */

router.delete("/:foodId", protect, removeCartValidation, validate, removeCartItem);

module.exports = router;