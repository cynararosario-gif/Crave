import express from 'express';
import { searchRecipe, getRecipeFromLink } from '../controllers/recipeController.js';

const router = express.Router();

router.get('/search', searchRecipe);
router.post('/search', searchRecipe);
router.post('/from-link', getRecipeFromLink);

export default router;
