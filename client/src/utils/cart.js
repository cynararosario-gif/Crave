export const buildCartItems = (ingredients = []) =>
  ingredients.map((ingredient, index) => ({
    id: `${ingredient.name.toLowerCase().replace(/\s+/g, '-')}-${index}`,
    name: ingredient.name,
    quantity: ingredient.quantity,
    price: Number(ingredient.price || 0),
    brand: index % 2 === 0 ? 'FarmFresh' : 'Daily Basket',
    bestValue: index % 3 === 0,
    pantry: false
  }));

export const formatCurrency = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(value);
