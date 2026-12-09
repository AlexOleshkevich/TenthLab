export default function Tooltip({
  content,
  children,
  position = 'top',
  className = '',
}) {
  const positionClasses =
    position === 'bottom'
      ? 'top-full mt-2 left-1/2 -translate-x-1/2'
      : 'bottom-full mb-2 left-1/2 -translate-x-1/2';

  const arrowClasses =
    position === 'bottom'
      ? 'bottom-full left-1/2 -translate-x-1/2 border-b-slate-900 border-x-transparent border-t-transparent border-4'
      : 'top-full left-1/2 -translate-x-1/2 border-t-slate-900 border-x-transparent border-b-transparent border-4';

  return (
    <span className={`group relative inline-flex ${className}`}>
      {children}
      <span
        role="tooltip"
        className={`pointer-events-none invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity duration-150 absolute z-30 w-max max-w-[240px] px-3 py-1.5 rounded-md bg-slate-900 text-slate-100 text-xs font-medium leading-snug shadow-lg text-center ${positionClasses}`}
      >
        {content}
        <span className={`absolute ${arrowClasses}`} aria-hidden="true" />
      </span>
    </span>
  );
}
