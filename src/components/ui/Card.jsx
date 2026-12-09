import Button from './Button.jsx';
import Icon from './Icon.jsx';
import Image from './Image.jsx';
import Text from './Text.jsx';
import Title from './Title.jsx';
import Tooltip from './Tooltip.jsx';

export default function Card({
  image,
  imageAlt,
  meta,
  title,
  description,
  buttonText = 'Записаться',
  buttonVariant = 'primary',
  onAction,
  tooltipText,
  featured = false,
  className = '',
}) {
  return (
    <article
      className={`bg-white rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-150 ${
        featured
          ? 'border border-blue-600 ring-1 ring-blue-600/20'
          : 'border border-slate-200 hover:border-slate-300'
      } ${className}`}
    >
      <div>
        <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900 border-b border-slate-200">
          <Image
            src={image}
            alt={imageAlt || title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
          />
        </div>

        <div className="p-6">
          {meta ? (
            <div className="text-xs font-medium text-slate-500 mb-2 tabular-nums">
              {meta}
            </div>
          ) : null}

          <Title level={3} className="!text-xl text-slate-900 mb-2.5">
            {title}
          </Title>

          <Text variant="body" className="text-slate-600 text-[15px]">
            {description}
          </Text>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
        <Button
          variant={buttonVariant}
          onClick={onAction}
          className="flex-1"
        >
          <span>{buttonText}</span>
          <Icon name="arrowRight" className="w-4 h-4" />
        </Button>

        {tooltipText ? (
          <Tooltip content={tooltipText} position="top">
            <button
              type="button"
              aria-label={`Подробнее о программе: ${title}`}
              className="w-[42px] h-[42px] rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 flex items-center justify-center transition-colors cursor-help focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
            >
              <Icon name="info" className="w-4 h-4" />
            </button>
          </Tooltip>
        ) : null}
      </div>
    </article>
  );
}
