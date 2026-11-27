// const foodValidation = require("../validators/foodValidation");
// const validate = require("../middleware/validate");
// const express = require("express");
// const {
//     createFood,
//     getFoods,
//     getFoodById,
//     updateFood,
//     deleteFood,
// } = require("../contollers/FoodController");

// const { protect } = require("../middleware/authMiddleware");
// const { admin } = require("../middleware/adminMiddleware");

// const router = express.Router();

// // Public route to get all food items
// router.get("/", getFoods);
// router.get("/:id", getFoodById);

// //admin routes for managing food items
// router.post("/", protect, admin, foodValidation, validate, createFood);
// router.put("/:id", protect, admin, foodValidation, validate, updateFood);
// router.delete("/:id", protect, admin, foodValidation, validate, deleteFood);

// module.exports = router;

// const foodValidation = require(”../validators/foodValidation”);
//  const validate = require(”../middleware/validate”);
//  const express = require(“express”);
// const {
//  createFood,
//  getFoods,
//  getFoodById,
//  updateFood,
//  deleteFood,
//  } = require(”../contollers/FoodController”);
// const { protect } = require(”../middleware/authMiddleware”);
//  const { admin } = require(”../middleware/adminMiddleware”);
// const router = express.Router();
// /**
// * @swagger
// * tags:
// * - name: Foods
// *   description: Food management endpoints
//  */
// /**
// @swagger
// /api/foods:
// get:
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
//    description: List of all food items
// */
//  router.get(”/”, getFoods);
// /**
// @swagger
// /api/foods/{id}:
// get:
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
//    description: Food not found
// */
//  router.get(”/:id”, getFoodById);
// /**
// @swagger
// /api/foods:
// post:
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
//    description: Food created successfully
// */
//  router.post(”/”, protect, admin, foodValidation, validate, createFood);
// /**
// @swagger
// /api/foods/{id}:
// put:
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
//    description: Food updated successfully
// */
//  router.put(”/:id”, protect, admin, foodValidation, validate, updateFood);
// /**
// @swagger
// /api/foods/{id}:
// delete:
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
//    description: Food deleted successfully
// */
//  router.delete(”/:id”, protect, admin, foodValidation, validate, deleteFood);
// module.exports = router;



// const foodValidation = require(”../validators/foodValidation”);
//  const validate = require(”../middleware/validate”);
//  const express = require(“express”);
// const {
//  createFood,
//  getFoods,
//  getFoodById,
//  updateFood,
//  deleteFood,
//  } = require(”../contollers/FoodController”);
// const { protect } = require(”../middleware/authMiddleware”);
//  const { admin } = require(”../middleware/adminMiddleware”);
// const router = express.Router();
// /**
// @swagger
// tags:
// name: Foods
// 	●	
// description: Food management endpoints
// */
// /**
// @swagger
// /api/foods:
// get:
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
//    description: List of all food items
// */
//  router.get(”/”, getFoods);
// /**
// @swagger
// /api/foods/{id}:
// get:
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
//    description: Food not found
// */
//  router.get(”/:id”, getFoodById);
// /**
// @swagger
// /api/foods:
// post:
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
//    description: Food created successfully
// */
//  router.post(”/”, protect, admin, foodValidation, validate, createFood);
// /**
// @swagger
// /api/foods/{id}:
// put:
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
//    description: Food updated successfully
// */
//  router.put(”/:id”, protect, admin, foodValidation, validate, updateFood);
// /**
// @swagger
// /api/foods/{id}:
// delete:
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
// 	●	
//    description: Food deleted successfully
// */
//  router.delete(”/:id”, protect, admin, foodValidation, validate, deleteFood);
// module.exports = router;


const foodValidation = require("../validators/foodValidation");
const validate = require("../middleware/validate");
const express = require("express");


const {
    createFood,
    getFoods,
    getFoodById,
    updateFood,
    deleteFood,
} = require("../controllers/FoodController");


const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");


const router = express.Router();


/**
 *  @swagger
 *  /api/foods:
 *  get:
 *  summary: Get all food items
 *  tags:
 *  - Foods
 *  responses : 
 *  200:
 *  description: list of all food items
 */
router.get("/", getFoods);
/**
 * @swagger
 * /api/foods/{id}:
 *   get:
 *     summary: Get food by ID
 *     tags:
 *       - Foods
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Food retrieved successfully
 *       404:
 *         description: Food not found
 */

router.get("/:id", getFoodById);

// /**


//  * @swagger
//  * /api/foods:
//  *   post:
//  *     summary: Create a new food item (Admin only)
//  *     tags:
//  *       - Foods
//  *     security:
//  *       - bearerAuth: []
//  *     responses:
//  *       201:
//  *         description: Food created successfully
//  *       401:
//  *         description: Unauthorized
//  *       403:
//  *         description: Admin access required
//  */

/**
 * @swagger
 * /api/foods:
 *   post:
 *     summary: Create a new food item (Admin only)
 *     tags:
 *       - Foods
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *               - price
 *               - category
 *               - isAvailable
 *             properties:
 *               name:
 *                 type: string
 *                 example: Jollof Rice
 *               description:
 *                 type: string
 *                 example: Nigerian jollof rice with grilled chicken
 *               price:
 *                 type: number
 *                 minimum: 1
 *                 example: 4500
 *               category:
 *                 type: string
 *                 example: Main Course
 *               isAvailable:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Food created successfully
 *       400:
 *         description: Invalid food details
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 */

router.post("/", protect, admin, foodValidation, validate, createFood);
// /**

/**
 * @swagger
 * /api/foods/{id}:
 *   put:
 *     summary: Update a food item (Admin only)
 *     tags:
 *       - Foods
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
 *               - name
 *               - description
 *               - price
 *               - category
 *               - isAvailable
 *             properties:
 *               name:
 *                 type: string
 *                 example: Jollof Rice
 *               description:
 *                 type: string
 *                 example: Nigerian jollof rice with grilled chicken
 *               price:
 *                 type: number
 *                 minimum: 1
 *                 example: 4500
 *               category:
 *                 type: string
 *                 example: Main Course
 *               isAvailable:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Food updated successfully
 *       400:
 *         description: Invalid food details
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Food not found
 */

router.put("/:id", protect, admin, foodValidation, validate, updateFood);
// /**
//  * @swagger
//  * /api/foods/{id}:
//  *   delete:
//  *     summary: Delete a food item (Admin only)
//  *     tags:
//  *       - Foods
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
//  *         description: Food deleted successfully
//  *       401:
//  *         description: Unauthorized
//  *       403:
//  *         description: Admin access required
//  *       404:
//  *         description: Food not found
//  */

/**
 * @swagger
 * /api/foods/{id}:
 *   delete:
 *     summary: Delete a food item (Admin only)
 *     tags:
 *       - Foods
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: "65f1a2b3c4d5e6f789012345"
 *     responses:
 *       200:
 *         description: Food deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 *       404:
 *         description: Food not found
 */

router.delete("/:id", protect, admin, deleteFood);


module.exports = router;
