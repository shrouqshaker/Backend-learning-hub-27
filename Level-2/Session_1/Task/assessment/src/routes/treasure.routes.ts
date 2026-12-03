import { Router } from "express";
import { getAllTreasures, createTreasure, getTreasureById } from "../controllers/treasure.controller";
import { authMiddleware } from "../middleware/auth";
import { validateTreasure } from "../middleware/validateTreasure";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Treasures
 *   description: Treasure vault endpoints
 * /health:
 *   get:
 *     summary: Check API health
 *     responses:
 *       200:
 *         description: API is running
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 * /treasures:
 *   get:
 *     tags: [Treasures]
 *     summary: List treasures, optionally filtered by category
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Treasures retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 treasures:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Treasure'
 *       400:
 *         description: Invalid category filter
 *       500:
 *         description: Internal server error
 *   post:
 *     tags: [Treasures]
 *     summary: Create a treasure
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TreasureInput'
 *     responses:
 *       201:
 *         description: Treasure created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 treasure:
 *                   $ref: '#/components/schemas/Treasure'
 *       400:
 *         description: Invalid treasure data
 *       401:
 *         description: Missing, invalid or expired JWT
 *       500:
 *         description: Internal server error
 * /treasures/{id}:
 *   get:
 *     tags: [Treasures]
 *     summary: Get a treasure by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Treasure found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 treasure:
 *                   $ref: '#/components/schemas/Treasure'
 *       400:
 *         description: Invalid treasure ID
 *       404:
 *         description: Treasure not found
 *       500:
 *         description: Internal server error
 * components:
 *   schemas:
 *     TreasureInput:
 *       type: object
 *       required: [name, category, value]
 *       properties:
 *         name:
 *           type: string
 *         category:
 *           type: string
 *         value:
 *           type: number
 *         description:
 *           type: string
 *     Treasure:
 *       allOf:
 *         - $ref: '#/components/schemas/TreasureInput'
 *         - type: object
 *           properties:
 *             _id:
 *               type: string
 *               readOnly: true
 */
router.get("/", getAllTreasures);
router.post("/", authMiddleware, validateTreasure, createTreasure);
router.get("/:id", getTreasureById);


export default router;
