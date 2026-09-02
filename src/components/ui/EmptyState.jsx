import Button from './Button'

/**
 * EmptyState — Standardized Zero-Data State Primitive
 *
 * @param {string} [icon='fa-box-open'] - FontAwesome icon
 * @param {string} title
 * @param {string} [description]
 * @param {{ label: string, href?: string, onClick?: Function }} [action]
 * @param {'sm'|'md'|'lg'} [size='md']
 */
export default function EmptyState({
  icon = 'fa-box-open',
  title = 'No items found',
  description,
  action,
  size = 'md',
  className = '',
}) {
  const sizeMap = {
    sm: {
      wrapper: 'py-6 px-4',
      iconBox: 'h-12 w-12 text-base',
      title: 'text-xs uppercase tracking-[0.14em]',
      desc: 'text-[11px]',
      btnSize: 'sm',
    },
    md: {
      wrapper: 'py-10 px-6',
      iconBox: 'h-16 w-16 text-xl',
      title: 'text-sm font-bold uppercase tracking-[0.14em]',
      desc: 'text-xs',
      btnSize: 'md',
    },
    lg: {
      wrapper: 'py-16 sm:py-20 px-6',
      iconBox: 'h-20 w-20 text-2xl',
      title: 'text-base sm:text-lg font-bold uppercase tracking-[0.12em]',
      desc: 'text-xs sm:text-sm',
      btnSize: 'md',
    },
  }

  const s = sizeMap[size] || sizeMap.md

  return (
    <div
      className={`flex flex-col items-center justify-center text-center ${s.wrapper} ${className}`}
    >
      <div
        className={`flex ${s.iconBox} items-center justify-center rounded-full bg-[#f7eee7] text-[#b0875a] shadow-xs`}
      >
        <i className={`fa-solid ${icon}`} />
      </div>

      <h3 className={`mt-4 font-bold text-[#1c1713] ${s.title}`}>{title}</h3>

      {description && (
        <p className={`mt-1.5 max-w-sm text-[#8a807a] leading-relaxed ${s.desc}`}>
          {description}
        </p>
      )}

      {action && (
        <div className="mt-5">
          <Button
            size={s.btnSize}
            to={action.href}
            onClick={action.onClick}
            variant="primary"
          >
            {action.label}
          </Button>
        </div>
      )}
    </div>
  )
}
