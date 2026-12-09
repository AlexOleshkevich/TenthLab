import { useState } from 'react';
import { useNavigate } from 'react-router';
import Avatar from '../../components/ui/Avatar.jsx';
import Button from '../../components/ui/Button.jsx';
import Icon from '../../components/ui/Icon.jsx';
import Image from '../../components/ui/Image.jsx';
import Link from '../../components/ui/Link.jsx';
import Section from '../../components/ui/Section.jsx';
import Text from '../../components/ui/Text.jsx';
import Title from '../../components/ui/Title.jsx';
import Tooltip from '../../components/ui/Tooltip.jsx';

const MENTORS = [
  {
    id: 'alexey',
    name: 'Алексей Смирнов',
    role: 'Senior .NET Architect',
    avatar: '/src/assets/images/mentor_alexey_1796683062334.jpg',
    meta: '9 лет в разработке · 300+ выпускников',
    bio: 'Проектирует высоконагруженные финтех-платформы на C# и ASP.NET Core. Ведёт модуль по архитектуре и базам данных.',
    tooltip: 'Консультирует по бэкенду, микросервисам и подготовке к систем-дизайну.',
  },
  {
    id: 'maria',
    name: 'Мария Волкова',
    role: 'Lead Frontend & UX Engineer',
    avatar: '/src/assets/images/mentor_maria_1796683062737.jpg',
    meta: '7 лет в разработке · Дизайн-системы',
    bio: 'Специализируется на проектировании пользовательских интерфейсов, доступности (a11y) и современных CSS-фреймворках.',
    tooltip: 'Курирует проекты на React, Tailwind CSS v4 и ревью компонентной архитектуры.',
  },
  {
    id: 'dmitry',
    name: 'Дмитрий Соколов',
    role: 'Staff Data & Python Engineer',
    avatar: '',
    meta: '8 лет в разработке · ML-пайплайны',
    bio: 'Строит ETL-процессы и аналитические витрины. Помогает студентам перейти от базового синтаксиса Python к прикладным задачам.',
    tooltip: 'Отвечает за программу по Python, SQL, Pandas и автоматизации анализа данных.',
  },
];

export default function About() {
  const navigate = useNavigate();
  const [mentorName, setMentorName] = useState('');
  const [mentorEmail, setMentorEmail] = useState('');
  const [mentorSent, setMentorSent] = useState(false);

  const handleMentorSubmit = (e) => {
    e.preventDefault();
    if (!mentorName.trim() || !mentorEmail.trim()) {
      return;
    }
    setMentorSent(true);
    setMentorName('');
    setMentorEmail('');
  };

  return (
    <>
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="text-sm font-medium text-blue-700 mb-3">
                О CodeCraft Academy
              </div>
              <Title level={1} className="text-slate-900 mb-5 max-w-2xl">
                Учим инженерному мышлению, а не пересказу документации
              </Title>
              <Text variant="lead" className="mb-6 max-w-2xl">
                CodeCraft Academy основана практикующими разработчиками в 2021 году. Мы строим программы вокруг реального цикла разработки: от постановки задачи и код-ревью до деплоя в облако.
              </Text>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-5 border-t border-b border-slate-200 mb-6">
                <div>
                  <div className="text-2xl font-bold text-slate-900 tabular-nums">
                    12–16
                  </div>
                  <Text variant="muted">человек в учебной группе</Text>
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 tabular-nums">
                    24 часа
                  </div>
                  <Text variant="muted">максимальное время код-ревью</Text>
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900 tabular-nums">
                    4 проекта
                  </div>
                  <Text variant="muted">в портфолио по итогам курса</Text>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" onClick={() => navigate('/contacts')}>
                  Задать вопрос методисту
                </Button>
                <Link
                  to="/"
                  className="text-sm font-semibold text-slate-700 hover:text-blue-700 px-2 py-2"
                >
                  <span>Смотреть программы курсов</span>
                  <Icon name="arrowRight" className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <Image
                  src="/src/assets/images/hero_academy_workspace_1796683061532.jpg"
                  alt="Аудитория и рабочие места преподавателей CodeCraft Academy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section
        title="Команда преподавателей"
        subtitle="Над каждым курсом работают действующие архитекторы и тимлиды из продуктовых компаний."
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {MENTORS.map((mentor) => (
              <article
                key={mentor.id}
                className="bg-white p-6 rounded-xl border border-slate-200 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <Avatar
                      src={mentor.avatar}
                      name={mentor.name}
                      role={mentor.role}
                      size="lg"
                    />

                    <Tooltip content={mentor.tooltip} position="top">
                      <button
                        type="button"
                        aria-label={`Специализация: ${mentor.name}`}
                        className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-help focus-visible:outline-2 focus-visible:outline-cyan-500"
                      >
                        <Icon name="info" className="w-4 h-4" />
                      </button>
                    </Tooltip>
                  </div>

                  <div className="text-xs font-medium text-slate-500 tabular-nums">
                    {mentor.meta}
                  </div>

                  <Text variant="body" className="text-slate-600 text-[15px]">
                    {mentor.bio}
                  </Text>
                </div>

                <Button
                  variant="outline"
                  onClick={() =>
                    navigate('/contacts', {
                      state: { selectedCourse: `Консультация с наставником (${mentor.name})` },
                    })
                  }
                  className="w-full"
                >
                  Записаться на разбор
                </Button>
              </article>
            ))}
          </div>

          <aside className="lg:col-span-4 bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex items-center gap-2.5 mb-2 text-blue-700">
              <Icon name="users" className="w-5 h-5" />
              <Title level={3} className="!text-lg text-slate-900">
                Стать наставником
              </Title>
            </div>
            <Text variant="muted" className="mb-5">
              Если у вас от 4 лет коммерческой разработки и вам близко наставничество — расскажите о своём стеке.
            </Text>

            {mentorSent ? (
              <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 space-y-3">
                <div className="flex items-center gap-2 text-emerald-800 text-sm font-semibold">
                  <Icon name="check" className="w-4 h-4 text-emerald-700" />
                  <span>Отклик получен</span>
                </div>
                <Text variant="small" className="text-emerald-900">
                  Куратор преподавателей свяжется с вами в течение двух рабочих дней.
                </Text>
                <Button
                  variant="outline"
                  onClick={() => setMentorSent(false)}
                  className="w-full"
                >
                  Отправить ещё раз
                </Button>
              </div>
            ) : (
              <form onSubmit={handleMentorSubmit} className="space-y-3.5">
                <div>
                  <label
                    htmlFor="mentor-name"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Имя и основной стек
                  </label>
                  <input
                    id="mentor-name"
                    type="text"
                    value={mentorName}
                    onChange={(e) => setMentorName(e.target.value)}
                    placeholder="Например, Анна · Go / PostgreSQL"
                    required
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mentor-email"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Email для связи
                  </label>
                  <input
                    id="mentor-email"
                    type="email"
                    value={mentorEmail}
                    onChange={(e) => setMentorEmail(e.target.value)}
                    placeholder="mentor@example.com"
                    required
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>

                <Button type="submit" variant="primary" className="w-full">
                  Отправить резюме
                </Button>
              </form>
            )}
          </aside>
        </div>
      </Section>
    </>
  );
}
