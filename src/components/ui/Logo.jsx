import Icon from './Icon.jsx';
import Link from './Link.jsx';

export default function Logo({ className = '' }) {
  return (
    <Link
      to="/"
      className={`text-lg sm:text-xl font-bold tracking-tight text-white hover:text-cyan-300 whitespace-nowrap shrink-0 ${className}`}
    >
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-700 text-cyan-300 shrink-0">
        <Icon name="code" className="w-4 h-4" strokeWidth={2.2} />
      </span>
      <span className="font-[family-name:var(--font-display)] whitespace-nowrap">
        CodeCraft Academy
      </span>
    </Link>
  );
}
