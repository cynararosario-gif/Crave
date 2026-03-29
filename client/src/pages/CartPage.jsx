import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import CartItem from '../components/CartItem';
import useAppContext from '../hooks/useAppContext';
import { formatCurrency } from '../utils/cart';

function CartPage() {
  const navigate = useNavigate();
  const { cartItems, cartTotal, removeCartItem, togglePantry, updateCartItemQuantity } = useAppContext();

  return (
    <div className="space-y-4">
      <section className="surface-card p-5">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-500">Smart Cart</p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">Your grocery lineup</h1>
        <p className="mt-2 text-sm text-slate-600">
          Mark pantry staples, keep the best-value picks, and update quantities before checkout.
        </p>
      </section>

      <div className="space-y-3">
        {cartItems.length ? (
          cartItems.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onTogglePantry={togglePantry}
              onRemove={removeCartItem}
              onUpdateQuantity={updateCartItemQuantity}
            />
          ))
        ) : (
          <div className="surface-card p-5 text-center">
            <p className="text-lg font-extrabold text-slate-900">Cart is empty</p>
            <p className="mt-2 text-sm text-slate-500">Add a recipe first to generate your ingredient basket.</p>
          </div>
        )}
      </div>

      <section className="surface-card p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Payable total</p>
            <h2 className="text-3xl font-extrabold text-slate-900">{formatCurrency(cartTotal)}</h2>
          </div>
          <Button className="px-6" onClick={() => navigate('/checkout')} disabled={!cartItems.length}>
            Checkout
          </Button>
        </div>
      </section>
    </div>
  );
}

export default CartPage;
