import express from 'express';
import { suggestMeals } from '../controllers/aiController.js';

const router = express.Router();

router.post('/suggest', suggestMeals);

export default router;
