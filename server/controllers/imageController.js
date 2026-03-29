import { detectDishFromImageFile } from '../services/imageService.js';

export function detectDish(req, res) {
  const recipe = detectDishFromImageFile(req.file);
  return res.json({ recipe });
}
