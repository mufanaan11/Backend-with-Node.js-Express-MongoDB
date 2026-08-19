import express from 'express';
import protect from '../middlewares/auth.js';
import authorize from '../middlewares/authorize.js';
import { getOverview } from '../controllers/adminController.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin-only endpoints
 */

/**
 * @swagger
 * /admin/overview:
 *   get:
 *     summary: Platform overview (admin only) - total users, transactions, top spending categories
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200: { description: Overview stats }
 *       403: { description: Access denied }
 */
router.get('/overview', protect, authorize('admin'), getOverview);

export default router;
