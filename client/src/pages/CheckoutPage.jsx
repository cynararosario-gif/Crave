import { useMemo, useState } from 'react';
import Button from '../components/Button';
import useAppContext from '../hooks/useAppContext';
import { formatCurrency } from '../utils/cart';
import { buildPlatformSearchUrl } from '../utils/platforms';

const platforms = [
  { name: 'Blinkit', eta: '10 mins', accent: 'from-yellow-400 to-orange-500' },
  { name: 'Zepto', eta: '12 mins', accent: 'from-rose-400 to-pink-500' },
  { name: 'BigBasket', eta: '30 mins', accent: 'from-green-400 to-emerald-600' }
];

function CheckoutPage() {
  const { cartItems, cartTotal, checkoutPlatform, setCheckoutPlatform } = useAppContext();
  const [redirecting, setRedirecting] = useState(false);
  const payableItems = useMemo(() => cartItems.filter((item) => !item.pantry), [cartItems]);

  const handlePlaceOrder = () => {
    setRedirecting(true);
    const url = buildPlatformSearchUrl(checkoutPlatform, payableItems);
    window.setTimeout(() => {
      if (url && url !== '#') {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
      setRedirecting(false);
    }, 1800);
  };

  return (
    <div className="space-y-4">
      <section className="surface-card p-5">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-500">Checkout</p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">Choose your delivery partner</h1>
      </section>

      <section className="grid gap-3">
        {platforms.map((platform) => {
          const isActive = checkoutPlatform === platform.name;
          return (
            <button
              key={platform.name}
              type="button"
              onClick={() => setCheckoutPlatform(platform.name)}
              className={`surface-card p-4 text-left ${isActive ? 'ring-2 ring-brand-400' : ''}`}
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className={`inline-flex rounded-full bg-gradient-to-r px-3 py-1 text-xs font-bold text-white ${platform.accent}`}>
                    {platform.name}
                  </p>
                  <p className="mt-3 text-sm text-slate-500">Fast grocery handoff</p>
                </div>
                <span className="text-sm font-extrabold text-slate-900">{platform.eta}</span>
              </div>
            </button>
          );
        })}
      </section>

      <section className="surface-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900">Order summary</h2>
          <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-600">
            {payableItems.length} items
          </span>
        </div>

        <div className="space-y-2">
          {payableItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between text-sm">
              <span className="text-slate-600">{item.name}</span>
              <span className="font-bold text-slate-900">{formatCurrency(item.price)}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-3xl bg-orange-50 p-4">
          <p className="text-xs text-slate-500">Redirect target</p>
          <p className="mt-1 text-lg font-extrabold text-slate-900">{checkoutPlatform}</p>
          <p className="mt-2 text-sm text-slate-600">Estimated bill: {formatCurrency(cartTotal)}</p>
          <p className="mt-2 text-xs text-slate-500">
            Current MVP behavior opens a product search on the selected platform using your ingredient list.
          </p>
        </div>
      </section>

      <Button className="w-full" onClick={handlePlaceOrder} disabled={!payableItems.length || redirecting}>
        {redirecting ? `Redirecting to ${checkoutPlatform}...` : `Continue with ${checkoutPlatform}`}
      </Button>
    </div>
  );
}

export default CheckoutPage;
