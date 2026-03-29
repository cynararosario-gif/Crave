import { getRecipeByDishName, getRecipeFromUrl } from '../services/recipeService.js';

export function searchRecipe(req, res) {
  const query = req.method === 'GET' ? req.query.q : req.body.query;

  if (!query) {
    return res.status(400).json({ error: 'Recipe query is required' });
  }

  return res.json({
    recipe: getRecipeByDishName(query)
  });
}

export function getRecipeFromLink(req, res) {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'Recipe URL is required' });
  }

  return res.json({
    recipe: getRecipeFromUrl(url)
  });
}
