const VARIANT_STYLES = {
  body: 'text-base leading-relaxed text-slate-700',
  lead: 'text-lg sm:text-xl leading-relaxed text-slate-600',
  muted: 'text-sm leading-relaxed text-slate-500',
  small: 'text-xs leading-normal text-slate-500',
  light: 'text-base leading-relaxed text-slate-300',
  'light-lead': 'text-lg sm:text-xl leading-relaxed text-slate-300',
};

export default function Text({ variant = 'body', children, className = '' }) {
  const style = VARIANT_STYLES[variant] || VARIANT_STYLES.body;
  return <p className={`${style} ${className}`}>{children}</p>;
}
