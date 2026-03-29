import { formatCurrency } from '../utils/cart';

function IngredientItem({ ingredient }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-orange-50 px-3 py-3">
      <div>
        <p className="text-sm font-extrabold text-slate-900">{ingredient.name}</p>
        <p className="text-xs text-slate-500">{ingredient.quantity}</p>
      </div>
      <span className="text-sm font-bold text-leaf-700">{formatCurrency(ingredient.price)}</span>
    </div>
  );
}

export default IngredientItem;
