const recipeCatalog = [
  {
    key: 'butter chicken',
    aliases: ['butter chicken', 'murgh makhani', 'chicken curry'],
    name: 'Butter Chicken',
    cuisine: 'North Indian',
    mood: ['creamy', 'spicy', 'comfort', 'indian'],
    image:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80',
    time: '35 mins',
    servings: 4,
    difficulty: 'Medium',
    ingredients: [
      { name: 'Chicken thighs', quantity: '500 g', price: 349 },
      { name: 'Greek yogurt', quantity: '150 g', price: 85 },
      { name: 'Butter', quantity: '100 g', price: 60 },
      { name: 'Tomato puree', quantity: '200 ml', price: 72 },
      { name: 'Garam masala', quantity: '2 tbsp', price: 45 },
      { name: 'Fresh cream', quantity: '120 ml', price: 95 }
    ],
    instructions: [
      'Marinate chicken with yogurt and spices for at least 20 minutes.',
      'Sear the chicken until lightly charred and set aside.',
      'Cook butter, tomato puree, and spices into a rich sauce.',
      'Add cream and simmer the chicken until fully cooked.',
      'Finish with a knob of butter and serve hot.'
    ]
  },
  {
    key: 'paneer tikka',
    aliases: ['paneer tikka', 'paneer starter', 'tandoori paneer'],
    name: 'Paneer Tikka',
    cuisine: 'North Indian',
    mood: ['veg', 'smoky', 'indian', 'protein'],
    image:
      'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80',
    time: '25 mins',
    servings: 3,
    difficulty: 'Easy',
    ingredients: [
      { name: 'Paneer cubes', quantity: '400 g', price: 240 },
      { name: 'Bell peppers', quantity: '2 pcs', price: 55 },
      { name: 'Hung curd', quantity: '120 g', price: 50 },
      { name: 'Tikka masala', quantity: '2 tbsp', price: 35 },
      { name: 'Onion', quantity: '1 large', price: 20 }
    ],
    instructions: [
      'Mix hung curd with tikka masala and salt.',
      'Coat paneer and vegetables in the marinade.',
      'Skewer and grill until the edges char.',
      'Serve with mint chutney and lemon.'
    ]
  },
  {
    key: 'chicken biryani',
    aliases: ['biryani', 'chicken biryani', 'dum biryani'],
    name: 'Chicken Biryani',
    cuisine: 'Indian',
    mood: ['spicy', 'celebration', 'rice', 'indian'],
    image:
      'https://images.unsplash.com/photo-1563379091339-03246963d29a?auto=format&fit=crop&w=900&q=80',
    time: '50 mins',
    servings: 4,
    difficulty: 'Hard',
    ingredients: [
      { name: 'Basmati rice', quantity: '400 g', price: 90 },
      { name: 'Chicken', quantity: '600 g', price: 360 },
      { name: 'Onion', quantity: '3 pcs', price: 35 },
      { name: 'Biryani masala', quantity: '3 tbsp', price: 55 },
      { name: 'Curd', quantity: '200 g', price: 45 },
      { name: 'Mint leaves', quantity: '1 bunch', price: 18 }
    ],
    instructions: [
      'Marinate chicken with curd and biryani masala.',
      'Parboil the rice with whole spices.',
      'Cook onions until golden and layer chicken and rice.',
      'Seal and dum cook until aromatic and fluffy.'
    ]
  },
  {
    key: 'creamy pasta',
    aliases: ['pasta', 'creamy pasta', 'white sauce pasta'],
    name: 'Creamy Pasta',
    cuisine: 'Italian',
    mood: ['comfort', 'quick', 'cheesy', 'mild'],
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80',
    time: '20 mins',
    servings: 2,
    difficulty: 'Easy',
    ingredients: [
      { name: 'Pasta', quantity: '250 g', price: 110 },
      { name: 'Cherry tomatoes', quantity: '200 g', price: 85 },
      { name: 'Olive oil', quantity: '60 ml', price: 70 },
      { name: 'Parmesan', quantity: '80 g', price: 120 },
      { name: 'Garlic', quantity: '4 cloves', price: 18 }
    ],
    instructions: [
      'Boil pasta until al dente.',
      'Saute garlic and tomatoes in olive oil.',
      'Toss pasta with parmesan and a splash of pasta water.',
      'Season well and serve immediately.'
    ]
  },
  {
    key: 'margherita pizza',
    aliases: ['pizza', 'margherita', 'cheese pizza'],
    name: 'Margherita Pizza',
    cuisine: 'Italian',
    mood: ['cheesy', 'comfort', 'party', 'kids'],
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
    time: '30 mins',
    servings: 2,
    difficulty: 'Medium',
    ingredients: [
      { name: 'Pizza base', quantity: '2 pcs', price: 90 },
      { name: 'Pizza sauce', quantity: '150 g', price: 65 },
      { name: 'Mozzarella', quantity: '200 g', price: 160 },
      { name: 'Basil leaves', quantity: '1 handful', price: 20 },
      { name: 'Olive oil', quantity: '2 tbsp', price: 24 }
    ],
    instructions: [
      'Spread pizza sauce over the base.',
      'Top with mozzarella and basil.',
      'Bake until the crust is crisp and the cheese bubbles.',
      'Finish with olive oil and serve hot.'
    ]
  },
  {
    key: 'veggie tacos',
    aliases: ['taco', 'tacos', 'veggie tacos'],
    name: 'Veggie Tacos',
    cuisine: 'Mexican',
    mood: ['fresh', 'street food', 'veg', 'quick'],
    image:
      'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=900&q=80',
    time: '18 mins',
    servings: 3,
    difficulty: 'Easy',
    ingredients: [
      { name: 'Taco shells', quantity: '6 pcs', price: 120 },
      { name: 'Black beans', quantity: '200 g', price: 75 },
      { name: 'Lettuce', quantity: '1 head', price: 45 },
      { name: 'Tomatoes', quantity: '2 pcs', price: 24 },
      { name: 'Cheddar', quantity: '100 g', price: 110 }
    ],
    instructions: [
      'Warm taco shells in the oven.',
      'Season and heat black beans.',
      'Fill shells with lettuce, beans, tomatoes, and cheese.',
      'Serve with lime and salsa.'
    ]
  },
  {
    key: 'fried rice',
    aliases: ['fried rice', 'veg fried rice', 'rice bowl'],
    name: 'Veg Fried Rice',
    cuisine: 'Asian',
    mood: ['quick', 'savory', 'rice', 'wok'],
    image:
      'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80',
    time: '15 mins',
    servings: 3,
    difficulty: 'Easy',
    ingredients: [
      { name: 'Cooked rice', quantity: '3 cups', price: 90 },
      { name: 'Carrot', quantity: '1 pc', price: 12 },
      { name: 'Capsicum', quantity: '1 pc', price: 28 },
      { name: 'Spring onion', quantity: '1 bunch', price: 20 },
      { name: 'Soy sauce', quantity: '2 tbsp', price: 18 }
    ],
    instructions: [
      'Stir-fry the vegetables on high heat.',
      'Add rice and seasonings.',
      'Toss until evenly coated and smoky.',
      'Finish with spring onions.'
    ]
  },
  {
    key: 'ramen bowl',
    aliases: ['ramen', 'noodles', 'ramen bowl'],
    name: 'Ramen Bowl',
    cuisine: 'Japanese',
    mood: ['soupy', 'comfort', 'warm', 'noodles'],
    image:
      'https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=900&q=80',
    time: '22 mins',
    servings: 2,
    difficulty: 'Medium',
    ingredients: [
      { name: 'Ramen noodles', quantity: '2 packs', price: 120 },
      { name: 'Mushrooms', quantity: '150 g', price: 65 },
      { name: 'Vegetable stock', quantity: '800 ml', price: 75 },
      { name: 'Soy sauce', quantity: '2 tbsp', price: 18 },
      { name: 'Boiled eggs', quantity: '2 pcs', price: 18 }
    ],
    instructions: [
      'Simmer the stock with soy sauce and mushrooms.',
      'Cook noodles separately.',
      'Assemble noodles in broth and top with eggs.',
      'Serve steaming hot.'
    ]
  },
  {
    key: 'loaded nachos',
    aliases: ['nachos', 'loaded nachos', 'cheesy nachos'],
    name: 'Loaded Nachos',
    cuisine: 'Mexican',
    mood: ['snack', 'party', 'cheesy', 'crunchy'],
    image:
      'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=900&q=80',
    time: '12 mins',
    servings: 3,
    difficulty: 'Easy',
    ingredients: [
      { name: 'Nacho chips', quantity: '1 pack', price: 95 },
      { name: 'Cheese sauce', quantity: '180 g', price: 95 },
      { name: 'Jalapenos', quantity: '1 jar', price: 85 },
      { name: 'Kidney beans', quantity: '200 g', price: 55 },
      { name: 'Salsa', quantity: '1 bottle', price: 90 }
    ],
    instructions: [
      'Spread nachos on a tray.',
      'Top with beans, salsa, jalapenos, and cheese sauce.',
      'Bake briefly until everything warms through.',
      'Serve immediately.'
    ]
  },
  {
    key: 'burrito bowl',
    aliases: ['burrito bowl', 'mexican bowl', 'rice bowl mexican'],
    name: 'Burrito Bowl',
    cuisine: 'Mexican',
    mood: ['healthy', 'fresh', 'protein', 'meal prep'],
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    time: '20 mins',
    servings: 2,
    difficulty: 'Easy',
    ingredients: [
      { name: 'Rice', quantity: '250 g', price: 55 },
      { name: 'Corn kernels', quantity: '150 g', price: 40 },
      { name: 'Black beans', quantity: '200 g', price: 75 },
      { name: 'Avocado', quantity: '1 pc', price: 80 },
      { name: 'Lettuce', quantity: '1 head', price: 45 }
    ],
    instructions: [
      'Cook rice and warm the beans.',
      'Assemble rice, beans, corn, lettuce, and avocado.',
      'Top with salsa or yogurt dressing.'
    ]
  },
  {
    key: 'smoothie bowl',
    aliases: ['smoothie bowl', 'mango smoothie bowl', 'breakfast bowl'],
    name: 'Mango Smoothie Bowl',
    cuisine: 'Fusion',
    mood: ['sweet', 'breakfast', 'fresh', 'fruit'],
    image:
      'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=900&q=80',
    time: '10 mins',
    servings: 1,
    difficulty: 'Easy',
    ingredients: [
      { name: 'Frozen mango', quantity: '250 g', price: 95 },
      { name: 'Banana', quantity: '1 pc', price: 10 },
      { name: 'Greek yogurt', quantity: '150 g', price: 85 },
      { name: 'Granola', quantity: '100 g', price: 90 },
      { name: 'Chia seeds', quantity: '2 tbsp', price: 30 }
    ],
    instructions: [
      'Blend mango, banana, and yogurt until thick.',
      'Pour into a bowl and top with granola and chia seeds.'
    ]
  }
];

export const trendingDishes = [
  { id: 'trend-1', name: 'Butter Chicken', image: recipeCatalog[0].image, tag: 'Trending' },
  { id: 'trend-2', name: 'Paneer Tikka', image: recipeCatalog[1].image, tag: 'Protein Hit' },
  { id: 'trend-3', name: 'Creamy Pasta', image: recipeCatalog[3].image, tag: 'Comfort' },
  { id: 'trend-4', name: 'Burrito Bowl', image: recipeCatalog[9].image, tag: 'Fresh' },
  { id: 'trend-5', name: 'Loaded Nachos', image: recipeCatalog[8].image, tag: 'Game Night' },
  { id: 'trend-6', name: 'Mango Smoothie Bowl', image: recipeCatalog[10].image, tag: 'Sweet Fix' }
];

const titleCase = (value = '') =>
  value
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

export const parseDishFromUrl = (url = '') => {
  const normalized = decodeURIComponent(url).toLowerCase();
  const cleaned = normalized
    .replace(/https?:\/\/(www\.)?/g, '')
    .replace(/[/?#=&_.-]+/g, ' ')
    .trim();

  if (!cleaned) return 'Butter Chicken';

  const tokens = cleaned.split(/\s+/).filter((token) => token.length > 2);
  const stopWords = new Set([
    'youtube',
    'youtu',
    'instagram',
    'watch',
    'reel',
    'shorts',
    'com',
    'www',
    'recipe',
    'video',
    'official'
  ]);

  const filtered = tokens.filter((token) => !stopWords.has(token)).join(' ');
  const directMatch = recipeCatalog.find((recipe) =>
    recipe.aliases.some((alias) => filtered.includes(alias))
  );

  if (directMatch) return directMatch.name;

  const keywords = tokens.filter((token) => !stopWords.has(token)).slice(0, 3);
  return titleCase(keywords.join(' ')) || 'Butter Chicken';
};

export const createMockRecipe = (dishName = 'Butter Chicken') => {
  const normalized = dishName.toLowerCase().trim();
  const matched = recipeCatalog.find((recipe) =>
    recipe.aliases.some((alias) => normalized.includes(alias))
  );
  const base = matched || recipeCatalog[0];

  return {
    id: (normalized || base.key).replace(/\s+/g, '-'),
    name: normalized ? titleCase(dishName) : base.name,
    image: base.image,
    cuisine: base.cuisine,
    time: base.time,
    servings: base.servings,
    difficulty: base.difficulty,
    ingredients: base.ingredients,
    instructions: base.instructions
  };
};

export const suggestDishesFromCraving = (input = '') => {
  const normalized = input.toLowerCase();
  const ranked = recipeCatalog
    .map((recipe) => {
      let score = 0;
      if (normalized.includes(recipe.cuisine.toLowerCase())) score += 3;
      recipe.mood.forEach((tag) => {
        if (normalized.includes(tag)) score += 2;
      });
      recipe.aliases.forEach((alias) => {
        if (normalized.includes(alias)) score += 4;
      });
      if (normalized.includes('veg') && recipe.mood.includes('veg')) score += 3;
      if (normalized.includes('healthy') && recipe.mood.includes('healthy')) score += 3;
      if (normalized.includes('quick') && recipe.time.includes('1')) score += 2;
      return { recipe, score };
    })
    .sort((a, b) => b.score - a.score);

  const top = ranked.filter((item) => item.score > 0).slice(0, 3).map((item) => createMockRecipe(item.recipe.name));
  return top.length ? top : [createMockRecipe('Creamy Pasta'), createMockRecipe('Butter Chicken'), createMockRecipe('Burrito Bowl')];
};

export const createMealAssistantFallback = (message = '') => {
  const suggestions = suggestDishesFromCraving(message);
  const lower = message.toLowerCase();
  const tone = lower.includes('healthy')
    ? 'You seem to want something lighter and still satisfying.'
    : lower.includes('spicy')
      ? 'You seem to be in the mood for bold flavor.'
      : lower.includes('quick')
        ? 'You seem to want something fast with low effort.'
        : 'Here are a few dishes that fit that craving.';

  return {
    reply: `${tone} I can turn any of these into a grocery cart instantly.`,
    suggestions,
    followUp: 'Want spicy, healthy, cheesy, high-protein, or under-20-minute options?'
  };
};

export const mockCartResponse = {
  items: []
};
