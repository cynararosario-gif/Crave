import axios from 'axios';
import {
  createMealAssistantFallback,
  createMockRecipe,
  mockCartResponse,
  parseDishFromUrl
} from '../utils/mockData';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api'
});

const withFallback = async (request, fallback) => {
  try {
    const response = await request();
    return response.data;
  } catch {
    return fallback();
  }
};

export const fetchRecipeByDish = async (dishName) => {
  const data = await withFallback(
    () => api.post('/recipes/search', { query: dishName }),
    () => createMockRecipe(dishName)
  );

  return data.recipe;
};

export const fetchRecipeFromLink = async (url) => {
  const data = await withFallback(
    () => api.post('/recipes/from-link', { url }),
    () => {
      const dish = parseDishFromUrl(url);
      return { recipe: createMockRecipe(dish) };
    }
  );

  return data.recipe;
};

export const detectDishFromImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);

  const data = await withFallback(
    () =>
      api.post('/image-detect', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      }),
    () => ({ recipe: createMockRecipe(file?.name?.replace(/\.[^.]+$/, '') || 'Loaded fries') })
  );

  return data.recipe;
};

export const fetchCartSnapshot = async () =>
  withFallback(() => api.get('/cart'), () => mockCartResponse);

export const fetchMealSuggestions = async (message) => {
  const data = await withFallback(
    () => api.post('/ai/suggest', { message }),
    () => createMealAssistantFallback(message)
  );

  return data;
};

export default api;
