import { createAssistantSuggestion } from '../services/aiService.js';

export function suggestMeals(req, res) {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  return res.json(createAssistantSuggestion(message));
}
