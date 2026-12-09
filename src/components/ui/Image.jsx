import { useState } from 'react';
import Icon from './Icon.jsx';

export default function Image({
  src,
  alt,
  className = '',
  fallbackClassName = '',
  loading = 'lazy',
  ...rest
}) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-slate-300 p-6 ${fallbackClassName || className}`}
      >
        <Icon name="code" className="w-8 h-8 text-cyan-400" />
        {alt ? (
          <span className="text-xs font-medium text-center text-slate-300 line-clamp-2">
            {alt}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
}
