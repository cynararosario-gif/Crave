import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../components/Button';
import IngredientItem from '../components/IngredientItem';
import useAppContext from '../hooks/useAppContext';
import { createMockRecipe } from '../utils/mockData';

function RecipePage() {
  const { recipeId } = useParams();
  const navigate = useNavigate();
  const { selectedRecipe, selectRecipe, addRecipeToCart } = useAppContext();

  useEffect(() => {
    if (!selectedRecipe || selectedRecipe.id !== recipeId) {
      selectRecipe(createMockRecipe(recipeId.replace(/-/g, ' ')));
    }
  }, [recipeId, selectedRecipe, selectRecipe]);

  const recipe = selectedRecipe?.id === recipeId ? selectedRecipe : createMockRecipe(recipeId.replace(/-/g, ' '));

  const handleAddToCart = () => {
    addRecipeToCart(recipe);
    navigate('/cart');
  };

  return (
    <div className="space-y-4">
      <img src={recipe.image} alt={recipe.name} className="h-64 w-full rounded-[2rem] object-cover shadow-card" />

      <section className="surface-card p-5">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-500">Recipe</p>
            <h1 className="text-3xl font-extrabold text-slate-900">{recipe.name}</h1>
          </div>
          <span className="rounded-full bg-leaf-100 px-3 py-1 text-xs font-bold text-leaf-700">
            {recipe.difficulty}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-3xl bg-orange-50 p-3">
            <p className="text-xs text-slate-500">Cook time</p>
            <p className="mt-1 text-sm font-extrabold text-slate-900">{recipe.time}</p>
          </div>
          <div className="rounded-3xl bg-orange-50 p-3">
            <p className="text-xs text-slate-500">Servings</p>
            <p className="mt-1 text-sm font-extrabold text-slate-900">{recipe.servings}</p>
          </div>
          <div className="rounded-3xl bg-orange-50 p-3">
            <p className="text-xs text-slate-500">Level</p>
            <p className="mt-1 text-sm font-extrabold text-slate-900">{recipe.difficulty}</p>
          </div>
        </div>
      </section>

      <section className="surface-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900">Ingredients</h2>
          <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-600">
            Priced cart-ready
          </span>
        </div>
        <div className="space-y-3">
          {recipe.ingredients.map((ingredient) => (
            <IngredientItem key={`${ingredient.name}-${ingredient.quantity}`} ingredient={ingredient} />
          ))}
        </div>
      </section>

      <section className="surface-card p-5">
        <h2 className="mb-4 text-lg font-extrabold text-slate-900">Steps</h2>
        <div className="space-y-3">
          {recipe.instructions.map((step, index) => (
            <div key={step} className="flex gap-3 rounded-3xl bg-orange-50 p-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-extrabold text-white">
                {index + 1}
              </div>
              <p className="text-sm leading-6 text-slate-600">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <Button className="w-full" onClick={handleAddToCart}>
        Add All to Cart
      </Button>
    </div>
  );
}

export default RecipePage;
