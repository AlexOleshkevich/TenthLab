import Text from './Text.jsx';
import Title from './Title.jsx';

export default function Section({
  id,
  title,
  titleLevel = 2,
  subtitle,
  action,
  children,
  className = '',
  containerClassName = '',
}) {
  return (
    <section id={id} className={`py-12 md:py-16 ${className}`}>
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${containerClassName}`}>
        {(title || subtitle || action) && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10">
            <div className="max-w-2xl">
              {title ? (
                <Title level={titleLevel} className="text-slate-900">
                  {title}
                </Title>
              ) : null}
              {subtitle ? (
                <Text variant="lead" className="mt-2.5 text-slate-600">
                  {subtitle}
                </Text>
              ) : null}
            </div>
            {action ? <div className="shrink-0">{action}</div> : null}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
