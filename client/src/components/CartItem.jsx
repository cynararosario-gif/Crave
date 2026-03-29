import Button from './Button';
import { formatCurrency } from '../utils/cart';

function CartItem({ item, onTogglePantry, onRemove, onUpdateQuantity }) {
  return (
    <div className="surface-card p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <p className="text-sm font-extrabold text-slate-900">{item.name}</p>
            {item.bestValue ? (
              <span className="rounded-full bg-leaf-100 px-2 py-1 text-[10px] font-bold text-leaf-700">
                Best Value
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-xs text-slate-500">{item.brand}</p>
        </div>
        <span className={`text-sm font-bold ${item.pantry ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
          {formatCurrency(item.price)}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <input
          value={item.quantity}
          onChange={(event) => onUpdateQuantity(item.id, event.target.value)}
          className="w-32 rounded-2xl border border-orange-100 bg-orange-50 px-3 py-2 text-sm outline-none focus:border-brand-400"
        />
        <label className="flex items-center gap-2 text-xs font-bold text-slate-600">
          <input type="checkbox" checked={item.pantry} onChange={() => onTogglePantry(item.id)} />
          In pantry
        </label>
      </div>

      <Button variant="secondary" className="mt-3 w-full" onClick={() => onRemove(item.id)}>
        Remove item
      </Button>
    </div>
  );
}

export default CartItem;
