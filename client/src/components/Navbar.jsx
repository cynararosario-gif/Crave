import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  const navClass = ({ isActive }) =>
    `rounded-full px-3 py-1.5 text-xs font-bold ${
      isActive ? 'bg-brand-100 text-brand-600' : 'text-slate-500'
    }`;

  return (
    <header className="mb-5 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-3">
        <div className="rounded-2xl bg-gradient-to-br from-brand-400 to-orange-500 px-3 py-2 text-white shadow-lg shadow-orange-200">
          CC
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-leaf-700">CraveCart</p>
          <p className="text-lg font-extrabold text-slate-900">Cook your craving</p>
        </div>
      </Link>
      <nav className="flex items-center gap-1 rounded-full bg-white/80 p-1 shadow-sm">
        <NavLink to="/" className={navClass}>
          Home
        </NavLink>
        <NavLink to="/cart" className={navClass}>
          Cart
        </NavLink>
        <NavLink to="/checkout" className={navClass}>
          Checkout
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
