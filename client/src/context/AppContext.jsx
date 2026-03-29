import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  detectDishFromImage,
  fetchCartSnapshot,
  fetchMealSuggestions,
  fetchRecipeByDish,
  fetchRecipeFromLink
} from '../services/api';
import { buildCartItems } from '../utils/cart';
import { trendingDishes } from '../utils/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [checkoutPlatform, setCheckoutPlatform] = useState('Blinkit');
  const [assistantLoading, setAssistantLoading] = useState(false);
  const [assistantState, setAssistantState] = useState({
    reply: 'Tell me what you feel like eating and I will suggest dishes plus build the cart.',
    suggestions: [],
    followUp: 'Examples: spicy Indian dinner, cheesy snack, healthy high-protein lunch.'
  });

  useEffect(() => {
    const loadCart = async () => {
      const savedCart = window.localStorage.getItem('cravecart-cart');
      const savedPlatform = window.localStorage.getItem('cravecart-platform');

      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }

      if (savedPlatform) {
        setCheckoutPlatform(savedPlatform);
      }

      try {
        const data = await fetchCartSnapshot();
        if (Array.isArray(data?.items) && data.items.length && !savedCart) {
          setCartItems(data.items.map((item) => ({ ...item, pantry: false })));
        }
      } catch {
        // Keep the cart empty when the backend is unavailable.
      }
    };

    loadCart();
  }, []);

  useEffect(() => {
    window.localStorage.setItem('cravecart-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    window.localStorage.setItem('cravecart-platform', checkoutPlatform);
  }, [checkoutPlatform]);

  const selectRecipe = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const searchDish = async (dishName) => {
    setLoading(true);
    try {
      const recipe = await fetchRecipeByDish(dishName);
      setRecipes((current) => {
        const next = current.filter((item) => item.id !== recipe.id);
        return [recipe, ...next];
      });
      setSelectedRecipe(recipe);
      return recipe;
    } finally {
      setLoading(false);
    }
  };

  const submitRecipeLink = async (url) => {
    setLoading(true);
    try {
      const recipe = await fetchRecipeFromLink(url);
      setRecipes((current) => {
        const next = current.filter((item) => item.id !== recipe.id);
        return [recipe, ...next];
      });
      setSelectedRecipe(recipe);
      return recipe;
    } finally {
      setLoading(false);
    }
  };

  const submitImage = async (file) => {
    setLoading(true);
    try {
      const recipe = await detectDishFromImage(file);
      setRecipes((current) => {
        const next = current.filter((item) => item.id !== recipe.id);
        return [recipe, ...next];
      });
      setSelectedRecipe(recipe);
      return recipe;
    } finally {
      setLoading(false);
    }
  };

  const askMealAssistant = async (message) => {
    setAssistantLoading(true);
    try {
      const data = await fetchMealSuggestions(message);
      setAssistantState(data);
      if (data.suggestions?.length) {
        setRecipes((current) => {
          const next = [...current];
          data.suggestions.forEach((recipe) => {
            if (!next.find((item) => item.id === recipe.id)) {
              next.push(recipe);
            }
          });
          return next;
        });
      }
      return data;
    } finally {
      setAssistantLoading(false);
    }
  };

  const addRecipeToCart = (recipe = selectedRecipe) => {
    if (!recipe) return;

    setCartItems((current) => {
      const merged = [...current];
      buildCartItems(recipe.ingredients).forEach((newItem) => {
        const existing = merged.find((item) => item.name === newItem.name);
        if (existing) {
          existing.quantity = `${existing.quantity} + ${newItem.quantity}`;
          existing.price = Number((existing.price + newItem.price).toFixed(2));
          existing.bestValue = existing.bestValue || newItem.bestValue;
        } else {
          merged.push(newItem);
        }
      });
      return merged;
    });
  };

  const togglePantry = (id) => {
    setCartItems((current) =>
      current.map((item) => (item.id === id ? { ...item, pantry: !item.pantry } : item))
    );
  };

  const removeCartItem = (id) => {
    setCartItems((current) => current.filter((item) => item.id !== id));
  };

  const updateCartItemQuantity = (id, quantity) => {
    setCartItems((current) =>
      current.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const cartTotal = useMemo(
    () =>
      cartItems.reduce((sum, item) => {
        if (item.pantry) return sum;
        return sum + item.price;
      }, 0),
    [cartItems]
  );

  const value = {
    recipes,
    selectedRecipe,
    cartItems,
    cartTotal,
    loading,
    assistantLoading,
    assistantState,
    trendingDishes,
    checkoutPlatform,
    setCheckoutPlatform,
    selectRecipe,
    searchDish,
    submitRecipeLink,
    submitImage,
    askMealAssistant,
    addRecipeToCart,
    togglePantry,
    removeCartItem,
    updateCartItemQuantity
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }

  return context;
}
