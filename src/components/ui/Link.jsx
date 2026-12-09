import { Link as RouterLink } from 'react-router';

export default function Link({
  to,
  href,
  children,
  className = '',
  external = false,
  ...rest
}) {
  const baseClass =
    'inline-flex items-center gap-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 rounded-sm';

  if (to && !external) {
    return (
      <RouterLink to={to} className={`${baseClass} ${className}`} {...rest}>
        {children}
      </RouterLink>
    );
  }

  return (
    <a
      href={href || to || '#'}
      className={`${baseClass} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
