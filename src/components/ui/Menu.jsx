import MenuItem from './MenuItem.jsx';

export default function Menu({
  items = [],
  ariaLabel = 'Навигация',
  className = '',
  listClassName = 'flex items-center gap-6',
  onItemClick,
}) {
  return (
    <nav aria-label={ariaLabel} className={className}>
      <ul className={listClassName}>
        {items.map((item) => (
          <MenuItem
            key={item.to}
            to={item.to}
            label={item.label}
            onClick={onItemClick}
          />
        ))}
      </ul>
    </nav>
  );
}
