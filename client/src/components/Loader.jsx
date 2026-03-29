function Loader({ label = 'Cooking up your cart...' }) {
  return (
    <div className="surface-card flex items-center gap-3 p-4">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-200 border-t-brand-500" />
      <div>
        <p className="text-sm font-extrabold text-slate-900">{label}</p>
        <p className="text-xs text-slate-500">Crunching ingredients and prices.</p>
      </div>
    </div>
  );
}

export default Loader;
