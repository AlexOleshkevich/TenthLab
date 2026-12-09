import { useState } from 'react';
import { useNavigate } from 'react-router';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import Logo from '../ui/Logo.jsx';
import Menu from '../ui/Menu.jsx';

const HEADER_MENU_ITEMS = [
  { to: '/', label: 'Главная' },
  { to: '/about', label: 'О нас' },
  { to: '/contacts', label: 'Контакты' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleConsultClick = () => {
    setMobileOpen(false);
    navigate('/contacts');
  };

  return (
    <header className="bg-slate-950 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <Logo />

        <Menu
          items={HEADER_MENU_ITEMS}
          ariaLabel="Основное меню"
          className="hidden md:block"
          listClassName="flex items-center gap-8"
        />

        <div className="hidden md:flex items-center shrink-0">
          <Button variant="secondary" onClick={handleConsultClick}>
            Подобрать курс
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
          className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-cyan-400"
        >
          <Icon name={mobileOpen ? 'close' : 'menu'} className="w-6 h-6" />
        </button>
      </div>

      {mobileOpen ? (
        <div className="md:hidden border-t border-slate-800 bg-slate-950 px-4 py-4 space-y-4">
          <Menu
            items={HEADER_MENU_ITEMS}
            ariaLabel="Мобильное меню"
            listClassName="flex flex-col gap-2"
            onItemClick={() => setMobileOpen(false)}
          />
          <Button
            variant="secondary"
            onClick={handleConsultClick}
            className="w-full"
          >
            Подобрать курс
          </Button>
        </div>
      ) : null}
    </header>
  );
}
