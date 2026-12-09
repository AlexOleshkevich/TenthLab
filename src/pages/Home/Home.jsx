import { useState } from 'react';
import { useNavigate } from 'react-router';
import Button from '../../components/ui/Button.jsx';
import Card from '../../components/ui/Card.jsx';
import Icon from '../../components/ui/Icon.jsx';
import Image from '../../components/ui/Image.jsx';
import Link from '../../components/ui/Link.jsx';
import Section from '../../components/ui/Section.jsx';
import Text from '../../components/ui/Text.jsx';
import Title from '../../components/ui/Title.jsx';
import Tooltip from '../../components/ui/Tooltip.jsx';

const COURSES = [
  {
    id: 'dotnet',
    category: 'backend',
    title: 'C# и ASP.NET Core',
    meta: '6 месяцев · Вечерняя группа · Старт 15 января',
    description:
      'Бэкенд-разработка на .NET, проектирование реляционных баз данных, очереди сообщений и микросервисная архитектура.',
    image: '/src/assets/images/course_dotnet_backend_1796683061561.jpg',
    imageAlt: 'Рабочее место бэкенд-разработчика на C# и ASP.NET Core',
    tooltipText: 'В программе: EF Core, PostgreSQL, Docker, REST API и юнит-тестирование.',
    featured: true,
    buttonVariant: 'primary',
  },
  {
    id: 'frontend',
    category: 'frontend',
    title: 'Frontend + Tailwind CSS',
    meta: '5 месяцев · Выходного дня · Старт 3 февраля',
    description:
      'Современная адаптивная вёрстка на Tailwind CSS, компонентная архитектура React, маршрутизация и оптимизация интерфейсов.',
    image: '/src/assets/images/course_frontend_ui_1796683062528.jpg',
    imageAlt: 'Рабочее место фронтенд-разработчика с дизайн-системой',
    tooltipText: 'В программе: HTML5, Tailwind CSS v4, JavaScript ES2024, React и Git.',
    featured: false,
    buttonVariant: 'primary',
  },
  {
    id: 'python',
    category: 'analytics',
    title: 'Python и аналитика',
    meta: '4 месяца · Онлайн-поток · Старт 10 февраля',
    description:
      'Автоматизация рабочих процессов, парсинг и очистка данных, SQL-запросы и практические основы машинного обучения.',
    image: '/src/assets/images/course_python_data_1796683062952.jpg',
    imageAlt: 'Аналитика данных и графики Python на экране монитора',
    tooltipText: 'В программе: Python 3, Pandas, SQL, визуализация и базовый ML.',
    featured: false,
    buttonVariant: 'primary',
  },
];

const FILTERS = [
  { id: 'all', label: 'Все программы' },
  { id: 'backend', label: 'Backend' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'analytics', label: 'Аналитика' },
];

const ACADEMY_METRICS = [
  { value: '80%', label: 'учебного времени занимает практика и код' },
  { value: '300+', label: 'выпускников уже работают в IT-командах' },
  { value: '9 лет', label: 'средний коммерческий опыт наставников' },
  { value: '1:1', label: 'еженедельные код-ревью на GitHub' },
];

const METHODOLOGY_STEPS = [
  {
    number: '01',
    title: 'Реальные проекты вместо сухих конспектов',
    text: 'Каждый модуль завершается практическим проектом в вашем публичном репозитории на GitHub с настроенной архитектурой и тестами.',
  },
  {
    number: '02',
    title: 'Личный ментор из продакшена',
    text: 'Действующие Senior-инженеры проверяют каждый пул-реквест, разбирают узкие места и проводят еженедельные созвоны.',
  },
  {
    number: '03',
    title: 'Подготовка к техническому интервью',
    text: 'Проводим тренировочные собеседования по алгоритмам, системному дизайну и стеку, помогаем оформить инженерное резюме.',
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');
  const [consultName, setConsultName] = useState('');
  const [consultEmail, setConsultEmail] = useState('');
  const [consultSubmitted, setConsultSubmitted] = useState(false);

  const filteredCourses =
    activeFilter === 'all'
      ? COURSES
      : COURSES.filter((course) => course.category === activeFilter);

  const scrollToCourses = () => {
    const el = document.getElementById('courses');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnroll = (courseTitle) => {
    navigate('/contacts', { state: { selectedCourse: courseTitle } });
  };

  const handleConsultSubmit = (e) => {
    e.preventDefault();
    if (!consultName.trim() || !consultEmail.trim()) {
      return;
    }
    setConsultSubmitted(true);
    setConsultName('');
    setConsultEmail('');
  };

  return (
    <>
      <section className="bg-slate-950 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="text-sm font-medium text-cyan-400 mb-4">
                Онлайн-формат · Набор на потоки 2026 года
              </div>

              <Title level={1} className="text-white mb-5 max-w-2xl">
                Освойте программирование с нуля до первого оффера
              </Title>

              <Text variant="light-lead" className="max-w-xl mb-8">
                Практические курсы по разработке и аналитике с проверкой каждого задания от действующих Senior-разработчиков.
              </Text>

              <div className="flex flex-wrap items-center gap-4">
                <Button variant="secondary" onClick={scrollToCourses}>
                  <span>Выбрать курс</span>
                  <Icon name="arrowRight" className="w-4 h-4" />
                </Button>

                <Button
                  variant="outline"
                  onClick={() => navigate('/contacts')}
                  className="!bg-slate-900 !text-white !border-slate-700 hover:!bg-slate-800"
                >
                  Записаться на консультацию
                </Button>

                <Tooltip
                  content="Ближайшие потоки стартуют 15 января и 3 февраля. Возможна помесячная оплата."
                  position="bottom"
                >
                  <button
                    type="button"
                    aria-label="Условия старта и оплаты"
                    className="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-cyan-400 py-2 px-1 transition-colors cursor-help focus-visible:outline-2 focus-visible:outline-cyan-400 rounded"
                  >
                    <Icon name="info" className="w-4 h-4" />
                    <span>График наборов</span>
                  </button>
                </Tooltip>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[260px] lg:min-h-[360px] rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                <Image
                  src="/src/assets/images/hero_academy_workspace_1796683061532.jpg"
                  alt="Учебное пространство CodeCraft Academy с мониторами и кодом"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {ACADEMY_METRICS.map((metric) => (
              <div
                key={metric.value}
                className="py-4 sm:py-2 sm:px-6 first:pl-0 last:pr-0"
              >
                <div className="text-2xl sm:text-3xl font-bold text-slate-900 font-[family-name:var(--font-display)] tabular-nums">
                  {metric.value}
                </div>
                <Text variant="muted" className="mt-1">
                  {metric.label}
                </Text>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section
        id="courses"
        title="Программы обучения"
        subtitle="Выберите направление под ваш текущий уровень и карьерные цели."
        action={
          <div
            role="group"
            aria-label="Фильтр курсов по направлению"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <Card
              key={course.id}
              image={course.image}
              imageAlt={course.imageAlt}
              meta={course.meta}
              title={course.title}
              description={course.description}
              buttonText="Записаться на курс"
              buttonVariant={course.buttonVariant}
              tooltipText={course.tooltipText}
              featured={course.featured}
              onAction={() => handleEnroll(course.title)}
            />
          ))}
        </div>
      </Section>

      <Section
        title="Как устроено обучение"
        subtitle="Системная практика под руководством опытных инженеров без отрыва от работы или учёбы."
        className="bg-white border-t border-slate-200"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
            {METHODOLOGY_STEPS.map((step) => (
              <div key={step.number} className="py-6 flex gap-5">
                <span className="font-[family-name:var(--font-mono)] text-sm font-semibold text-blue-700 tabular-nums pt-0.5 shrink-0">
                  {step.number}.
                </span>
                <div>
                  <Title level={3} className="!text-lg text-slate-900 mb-1.5">
                    {step.title}
                  </Title>
                  <Text variant="body" className="text-slate-600">
                    {step.text}
                  </Text>
                </div>
              </div>
            ))}

            <div className="py-5 flex items-center justify-between gap-4">
              <Text variant="muted">
                Познакомьтесь с преподавателями и их опытом в индустрии
              </Text>
              <Link
                to="/about"
                className="text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
              >
                <span>Команда академии</span>
                <Icon name="arrowRight" className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-5 bg-slate-50 p-6 sm:p-8 rounded-xl border border-slate-200">
            <Title level={3} className="!text-xl text-slate-900 mb-2">
              Бесплатная консультация
            </Title>
            <Text variant="muted" className="mb-6">
              Оставьте контакты — методист поможет выбрать программу и расскажет о расписании потоков.
            </Text>

            {consultSubmitted ? (
              <div className="p-5 rounded-lg bg-emerald-50 border border-emerald-200 space-y-3">
                <div className="flex items-center gap-2 text-emerald-800 font-semibold text-sm">
                  <Icon name="check" className="w-5 h-5 text-emerald-700" />
                  <span>Заявка успешно отправлена</span>
                </div>
                <Text variant="muted" className="text-emerald-900">
                  Мы свяжемся с вами в рабочее время и подберём удобный формат обучения.
                </Text>
                <Button
                  variant="outline"
                  onClick={() => setConsultSubmitted(false)}
                  className="w-full"
                >
                  Отправить ещё одну заявку
                </Button>
              </div>
            ) : (
              <form onSubmit={handleConsultSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="consult-name"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Ваше имя
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    value={consultName}
                    onChange={(e) => setConsultName(e.target.value)}
                    placeholder="Например, Игорь"
                    required
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="consult-email"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Email для ответа
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    value={consultEmail}
                    onChange={(e) => setConsultEmail(e.target.value)}
                    placeholder="name@example.com"
                    required
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>

                <Button type="submit" variant="primary" className="w-full">
                  <span>Оставить заявку</span>
                  <Icon name="send" className="w-4 h-4" />
                </Button>
              </form>
            )}
          </aside>
        </div>
      </Section>
    </>
  );
}
