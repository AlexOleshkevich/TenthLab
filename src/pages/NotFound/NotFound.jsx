import { useNavigate } from 'react-router';
import Button from '../../components/ui/Button.jsx';
import Icon from '../../components/ui/Icon.jsx';
import Link from '../../components/ui/Link.jsx';
import Section from '../../components/ui/Section.jsx';
import Text from '../../components/ui/Text.jsx';
import Title from '../../components/ui/Title.jsx';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <Section className="py-20 md:py-28">
      <div className="max-w-xl mx-auto text-center bg-white p-8 sm:p-12 rounded-xl border border-slate-200">
        <div className="font-[family-name:var(--font-mono)] text-5xl sm:text-6xl font-bold text-blue-700 tabular-nums mb-4">
          404
        </div>
        <Title level={1} className="!text-2xl sm:!text-3xl text-slate-900 mb-3">
          Страница не найдена
        </Title>
        <Text variant="body" className="text-slate-600 mb-8">
          Возможно, адрес был введён с опечаткой или страница была перенесена. Вернитесь на главную, чтобы выбрать программу обучения.
        </Text>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button variant="primary" onClick={() => navigate('/')}>
            <Icon name="arrowLeft" className="w-4 h-4" />
            <span>Вернуться на главную</span>
          </Button>
          <Link
            to="/contacts"
            className="text-sm font-medium text-slate-700 hover:text-blue-700 px-3 py-2"
          >
            Связаться с поддержкой
          </Link>
        </div>
      </div>
    </Section>
  );
}
