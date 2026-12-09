import { useState } from 'react';
import Text from './Text.jsx';
import Title from './Title.jsx';

const SIZE_CLASSES = {
  md: 'w-14 h-14 text-base',
  lg: 'w-20 h-20 text-lg',
};

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function Avatar({
  src,
  name,
  role,
  size = 'lg',
  className = '',
}) {
  const [imgError, setImgError] = useState(false);
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.lg;

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div
        className={`${sizeClass} rounded-full overflow-hidden border border-slate-200 bg-slate-900 text-cyan-300 flex items-center justify-center font-semibold shrink-0`}
      >
        {src && !imgError ? (
          <img
            src={src}
            alt={name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <span aria-hidden="true">{getInitials(name)}</span>
        )}
      </div>

      <div className="min-w-0">
        <Title level={3} className="!text-lg font-semibold text-slate-900 truncate">
          {name}
        </Title>
        {role ? (
          <Text variant="muted" className="text-blue-700 font-medium truncate">
            {role}
          </Text>
        ) : null}
      </div>
    </div>
  );
}
