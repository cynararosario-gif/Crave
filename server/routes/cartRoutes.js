import express from 'express';
import { getCartSnapshot } from '../controllers/cartController.js';

const router = express.Router();

router.get('/', getCartSnapshot);

export default router;
