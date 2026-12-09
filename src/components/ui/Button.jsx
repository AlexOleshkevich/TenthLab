const VARIANT_STYLES = {
  primary:
    'bg-blue-700 text-white border border-blue-700 hover:bg-blue-800 hover:border-blue-800 shadow-xs',
  secondary:
    'bg-cyan-400 text-slate-950 border border-cyan-400 hover:bg-cyan-300 hover:border-cyan-300 font-semibold',
  outline:
    'bg-white text-slate-900 border border-slate-300 hover:bg-slate-100 hover:border-slate-400',
};

export default function Button({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  className = '',
  disabled = false,
  ...rest
}) {
  const style = VARIANT_STYLES[variant] || VARIANT_STYLES.primary;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed ${style} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
