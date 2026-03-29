function Button({
  children,
  className = '',
  variant = 'primary',
  type = 'button',
  ...props
}) {
  const variants = {
    primary: 'bg-gradient-to-r from-brand-500 to-orange-500 text-white shadow-lg shadow-orange-200',
    secondary: 'bg-white text-slate-900 border border-orange-100',
    success: 'bg-gradient-to-r from-leaf-500 to-emerald-500 text-white shadow-lg shadow-green-200'
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-2xl px-4 py-3 text-sm font-extrabold transition active:scale-[0.98] ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
