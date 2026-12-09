const LEVEL_STYLES = {
  1: 'text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] text-balance',
  2: 'text-2xl sm:text-3xl font-bold tracking-tight leading-[1.2] text-balance',
  3: 'text-xl sm:text-2xl font-semibold tracking-tight leading-[1.28]',
  4: 'text-lg font-semibold tracking-tight leading-[1.35]',
  5: 'text-base font-semibold leading-[1.4]',
  6: 'text-sm font-semibold leading-[1.4]',
};

export default function Title({ level = 2, children, className = '' }) {
  const safeLevel = Math.min(6, Math.max(1, Number(level) || 2));
  const Tag = `h${safeLevel}`;
  const baseStyle = LEVEL_STYLES[safeLevel] || LEVEL_STYLES[2];

  return <Tag className={`${baseStyle} ${className}`}>{children}</Tag>;
}
