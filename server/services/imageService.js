import { getRecipeByDishName } from './recipeService.js';

export function detectDishFromImageFile(file) {
  const originalName = file?.originalname || 'loaded-fries.jpg';
  const inferredDish = originalName.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
  return getRecipeByDishName(inferredDish || 'loaded fries');
}
