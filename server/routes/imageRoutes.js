import express from 'express';
import multer from 'multer';
import { detectDish } from '../controllers/imageController.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/image-detect', upload.single('image'), detectDish);

export default router;
