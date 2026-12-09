import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import Button from '../../components/ui/Button.jsx';
import Icon from '../../components/ui/Icon.jsx';
import Link from '../../components/ui/Link.jsx';
import Section from '../../components/ui/Section.jsx';
import Text from '../../components/ui/Text.jsx';
import Title from '../../components/ui/Title.jsx';

const COURSE_OPTIONS = [
  'Общая консультация по подбору курса',
  'C# и ASP.NET Core',
  'Frontend + Tailwind CSS',
  'Python и аналитика',
];

export default function Contacts() {
  const location = useLocation();
  const initialCourse = location.state?.selectedCourse || COURSE_OPTIONS[0];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(initialCourse);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (location.state?.selectedCourse) {
      setTopic(location.state.selectedCourse);
    }
  }, [location.state]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Пожалуйста, укажите ваше имя (минимум 2 символа).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Пожалуйста, введите корректный адрес электронной почты.');
      return;
    }

    if (trimmedMessage.length < 5) {
      setError('Напишите, пожалуйста, короткий вопрос или комментарий.');
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('sent');
    }, 150);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setError('');
    setStatus('idle');
  };

  return (
    <Section
      title="Контакты и обратная связь"
      titleLevel={1}
      subtitle="Отвечаем на вопросы по программам, расписанию ближайших потоков и корпоративному обучению."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-start">
        <article className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-xl border border-slate-200">
          <Title level={2} className="!text-xl text-slate-900 mb-2">
            Напишите нам
          </Title>
          <Text variant="muted" className="mb-6">
            Оставьте заявку — менеджер учебного отдела свяжется с вами в течение рабочего дня.
          </Text>

          {status === 'sent' ? (
            <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 space-y-4">
              <div className="flex items-center gap-2.5 text-emerald-900 font-semibold">
                <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <Icon name="check" className="w-4 h-4" />
                </span>
                <span>Сообщение отправлено</span>
              </div>
              <Text variant="body" className="text-emerald-900 text-sm">
                Спасибо, {name}! Мы получили ваше обращение по теме «{topic}» и направим ответ на{' '}
                <span className="font-medium">{email}</span>.
              </Text>
              <Button variant="outline" onClick={handleReset}>
                Отправить ещё одно сообщение
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {error ? (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  {error}
                </div>
              ) : null}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Ваше имя
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Иван Петров"
                    required
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ivan@example.com"
                    required
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Направление или тема обращения
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                >
                  {!COURSE_OPTIONS.includes(topic) ? (
                    <option value={topic}>{topic}</option>
                  ) : null}
                  {COURSE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                  Вопрос или сообщение
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Расскажите о вашем опыте и целях обучения..."
                  required
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                disabled={status === 'submitting'}
              >
                <span>
                  {status === 'submitting' ? 'Отправка...' : 'Отправить сообщение'}
                </span>
                <Icon name="send" className="w-4 h-4" />
              </Button>
            </form>
          )}
        </article>

        <aside className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-xl border border-slate-200 space-y-6">
          <div>
            <Title level={2} className="!text-xl text-slate-900 mb-2">
              Наш учебный центр
            </Title>
            <Text variant="muted">
              Занятия проходят онлайн, а в офисе можно познакомиться с командой и забрать печатные материалы.
            </Text>
          </div>

          <div
            className="rounded-lg border border-slate-200 bg-slate-950 p-5 text-slate-200"
            aria-label="Схема расположения учебного центра CodeCraft Academy"
          >
            <svg
              viewBox="0 0 360 150"
              className="w-full h-36"
              role="img"
              aria-label="Схема квартала: ул. Программистов, 42"
            >
              <rect width="360" height="150" rx="8" fill="#0f172a" />
              <path d="M0 45 H360 M0 105 H360" stroke="#1e293b" strokeWidth="10" />
              <path d="M90 0 V150 M250 0 V150" stroke="#1e293b" strokeWidth="10" />
              <rect x="120" y="60" width="96" height="32" rx="4" fill="#1d4ed8" fillOpacity="0.25" stroke="#38bdf8" strokeWidth="1.5" />
              <circle cx="168" cy="76" r="5" fill="#22d3ee" />
              <text x="168" y="132" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">
                ул. Программистов, 42 · офис 305
              </text>
            </svg>
          </div>

          <dl className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Icon name="mapPin" className="w-5 h-5 text-blue-700 mt-0.5" />
              <div>
                <dt className="font-semibold text-slate-900">Адрес</dt>
                <dd className="text-slate-600">ул. Программистов, 42, офис 305</dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Icon name="phone" className="w-5 h-5 text-blue-700 mt-0.5" />
              <div>
                <dt className="font-semibold text-slate-900">Телефон</dt>
                <dd className="tabular-nums">
                  <Link
                    href="tel:+375291234567"
                    className="text-slate-600 hover:text-blue-700"
                  >
                    +375 (29) 123-45-67
                  </Link>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Icon name="mail" className="w-5 h-5 text-blue-700 mt-0.5" />
              <div>
                <dt className="font-semibold text-slate-900">Электронная почта</dt>
                <dd>
                  <Link
                    href="mailto:hello@codecraft.academy"
                    className="text-slate-600 hover:text-blue-700"
                  >
                    hello@codecraft.academy
                  </Link>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Icon name="clock" className="w-5 h-5 text-blue-700 mt-0.5" />
              <div>
                <dt className="font-semibold text-slate-900">Время работы</dt>
                <dd className="text-slate-600 tabular-nums">Пн–Пт, с 09:00 до 20:00</dd>
              </div>
            </div>
          </dl>
        </aside>
      </div>
    </Section>
  );
}
