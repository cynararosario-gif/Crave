import { useNavigate } from 'react-router-dom';
import useAppContext from '../hooks/useAppContext';

function DishCard({ dish }) {
  const navigate = useNavigate();
  const { selectRecipe, searchDish } = useAppContext();

  const handleOpen = async () => {
    if (dish.ingredients) {
      selectRecipe(dish);
      navigate(`/recipe/${dish.id}`);
      return;
    }

    const recipe = await searchDish(dish.name);
    navigate(`/recipe/${recipe.id}`);
  };

  return (
    <button
      type="button"
      onClick={handleOpen}
      className="surface-card overflow-hidden text-left transition-transform active:scale-[0.99]"
    >
      <img src={dish.image} alt={dish.name} className="h-28 w-full object-cover" />
      <div className="p-3">
        <div className="mb-2 flex items-center justify-between gap-3">
          <h3 className="truncate text-sm font-extrabold text-slate-900">{dish.name}</h3>
          {dish.tag ? (
            <span className="rounded-full bg-brand-100 px-2 py-1 text-[10px] font-bold text-brand-600">
              {dish.tag}
            </span>
          ) : null}
        </div>
        <p className="text-xs text-slate-500">Tap to build a grocery-ready recipe cart.</p>
      </div>
    </button>
  );
}

export default DishCard;
