import express from 'express';
import protect from '../middlewares/auth.js';
import upload from '../middlewares/upload.js';
import { uploadProfilePicture } from '../controllers/uploadController.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Upload
 *   description: File uploads (profile pictures via Cloudinary)
 */

/**
 * @swagger
 * /upload/profile-picture:
 *   post:
 *     summary: Upload a profile picture to Cloudinary
 *     tags: [Upload]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200: { description: Upload successful, returns the image URL }
 *       400: { description: No file uploaded or invalid file type }
 */
router.post('/profile-picture', protect, upload.single('file'), uploadProfilePicture);

export default router;
