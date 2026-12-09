import { NavLink } from 'react-router';

export default function MenuItem({ to, label, onClick, className = '' }) {
  return (
    <li className="shrink-0">
      <NavLink
        to={to}
        end={to === '/'}
        onClick={onClick}
        className={({ isActive }) =>
          `inline-block py-1.5 text-sm whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 rounded-sm ${
            isActive
              ? 'text-cyan-400 font-bold'
              : 'text-slate-300 font-medium hover:text-white'
          } ${className}`
        }
      >
        {label}
      </NavLink>
    </li>
  );
}
