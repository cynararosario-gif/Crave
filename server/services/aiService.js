import { createRecipeListFromCraving } from './recipeService.js';

export function createAssistantSuggestion(message = '') {
  const normalized = message.toLowerCase();
  const suggestions = createRecipeListFromCraving(normalized);

  let reply = 'Here are dishes that match that craving.';
  if (normalized.includes('healthy')) {
    reply = 'You sound like you want something lighter, fresh, and still filling.';
  } else if (normalized.includes('spicy')) {
    reply = 'You sound like you want something bold and flavor-heavy.';
  } else if (normalized.includes('cheesy')) {
    reply = 'You sound like you want something rich, cheesy, and comforting.';
  } else if (normalized.includes('quick')) {
    reply = 'You sound like you want something fast and low-friction.';
  }

  return {
    reply: `${reply} I picked options that can be converted into a grocery cart right away.`,
    suggestions,
    followUp: 'Refine it with preferences like veg, chicken, healthy, spicy, under 20 minutes, or budget.'
  };
}
