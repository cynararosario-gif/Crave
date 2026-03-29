import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';
import Loader from './Loader';
import useAppContext from '../hooks/useAppContext';

function CravingAssistant() {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const { askMealAssistant, assistantLoading, assistantState, selectRecipe } = useAppContext();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!message.trim()) return;
    await askMealAssistant(message);
  };

  const openSuggestion = (recipe) => {
    selectRecipe(recipe);
    navigate(`/recipe/${recipe.id}`);
  };

  return (
    <section className="surface-card p-5">
      <div className="mb-4">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-500">AI Meal Guide</p>
        <h2 className="mt-2 text-2xl font-extrabold text-slate-900">What do you want to eat?</h2>
        <p className="mt-2 text-sm text-slate-600">
          Describe your craving in plain English and get dish suggestions that can become a cart.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={3}
          placeholder="I want something spicy, comforting, and chicken-based for dinner..."
          className="w-full resize-none rounded-3xl border border-orange-100 bg-orange-50 px-4 py-4 text-sm outline-none focus:border-brand-400"
        />
        <Button type="submit" className="w-full">
          Ask CraveCart AI
        </Button>
      </form>

      {assistantLoading ? <div className="mt-4"><Loader label="Finding dishes for your craving..." /></div> : null}

      <div className="mt-4 rounded-3xl bg-orange-50 p-4">
        <p className="text-sm font-bold text-slate-900">{assistantState.reply}</p>
        <p className="mt-2 text-xs text-slate-500">{assistantState.followUp}</p>
      </div>

      {assistantState.suggestions?.length ? (
        <div className="mt-4 grid gap-3">
          {assistantState.suggestions.map((recipe) => (
            <button
              key={recipe.id}
              type="button"
              onClick={() => openSuggestion(recipe)}
              className="flex items-center gap-3 rounded-3xl bg-white px-3 py-3 text-left shadow-sm"
            >
              <img src={recipe.image} alt={recipe.name} className="h-16 w-16 rounded-2xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-extrabold text-slate-900">{recipe.name}</p>
                <p className="text-xs text-slate-500">{recipe.time} • {recipe.difficulty}</p>
              </div>
              <span className="rounded-full bg-brand-100 px-3 py-1 text-[10px] font-bold text-brand-600">
                View
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}

export default CravingAssistant;
