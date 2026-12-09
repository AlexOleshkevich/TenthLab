import Icon from '../ui/Icon.jsx';
import Link from '../ui/Link.jsx';
import Logo from '../ui/Logo.jsx';
import Menu from '../ui/Menu.jsx';
import Text from '../ui/Text.jsx';

const FOOTER_MENU_ITEMS = [
  { to: '/', label: 'Главная' },
  { to: '/about', label: 'Преподаватели' },
  { to: '/contacts', label: 'Связаться с нами' },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-slate-800/80">
          <div className="space-y-2 max-w-sm">
            <Logo />
            <Text variant="small" className="text-slate-400">
              Практическая IT-академия: обучение разработке на реальных проектах с код-ревью от Senior-наставников.
            </Text>
          </div>

          <Menu
            items={FOOTER_MENU_ITEMS}
            ariaLabel="Навигация в подвале"
            listClassName="flex flex-wrap items-center gap-6"
          />

          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="https://t.me"
              external
              aria-label="Telegram CodeCraft Academy"
              className="p-2 rounded-lg border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-slate-700"
            >
              <Icon name="telegram" className="w-4 h-4" />
            </Link>
            <Link
              href="https://github.com"
              external
              aria-label="GitHub CodeCraft Academy"
              className="p-2 rounded-lg border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-slate-700"
            >
              <Icon name="github" className="w-4 h-4" />
            </Link>
            <Link
              href="mailto:hello@codecraft.academy"
              aria-label="Написать на почту"
              className="p-2 rounded-lg border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-slate-700"
            >
              <Icon name="mail" className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>© 2026 CodeCraft Academy. Все права защищены.</p>
          <div className="flex flex-wrap items-center gap-4 tabular-nums">
            <Link
              href="tel:+375291234567"
              className="text-slate-400 hover:text-white"
            >
              +375 (29) 123-45-67
            </Link>
            <span aria-hidden="true">·</span>
            <span>ул. Программистов, 42, офис 305</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
