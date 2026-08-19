import express from 'express';
import protect from '../middlewares/auth.js';
import { getCategories } from '../controllers/categoryController.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Categories
 *   description: Predefined transaction categories
 */

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: List predefined categories
 *     tags: [Categories]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: List of category names }
 */
router.get('/', protect, getCategories);

export default router;
