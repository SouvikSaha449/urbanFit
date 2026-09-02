import { Link } from 'react-router-dom'

/**
 * Button — Standardized Luxury Action Primitive
 *
 * Supports polymorphic rendering (renders as `<Link>` if `to` is provided,
 * or `<button>` otherwise).
 *
 * @param {'primary'|'secondary'|'gold'|'ghost'|'danger'} [variant='primary']
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {string} [icon] - FontAwesome icon class string (e.g. 'fa-bag-shopping')
 * @param {'left'|'right'} [iconPosition='left']
 * @param {boolean} [loading=false]
 * @param {boolean} [fullWidth=false]
 * @param {string} [to] - If provided, renders as React Router Link
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading = false,
  fullWidth = false,
  disabled = false,
  to,
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const variantMap = {
    primary:
      'bg-[#1c1713] text-white hover:bg-[#b0875a] shadow-xs active:scale-[0.98]',
    secondary:
      'border border-[#d9cdc4] bg-white text-[#1c1713] hover:border-[#b0875a] hover:text-[#b0875a] active:scale-[0.98]',
    gold:
      'bg-[#b0875a] text-white hover:bg-[#1c1713] shadow-md active:scale-[0.98]',
    ghost:
      'bg-transparent text-[#5d534f] hover:text-[#1c1713] hover:bg-[#fffaf7]',
    danger:
      'bg-[#fdf2f0] text-[#a65f42] border border-[#f5c7be] hover:bg-[#a65f42] hover:text-white',
  }

  const sizeMap = {
    sm: 'py-1.5 px-3.5 text-[10px] sm:text-[11px] gap-1.5 tracking-[0.1em]',
    md: 'py-2.5 px-5 text-xs font-bold gap-2 tracking-[0.14em]',
    lg: 'py-3.5 sm:py-4 px-7 text-xs sm:text-sm font-bold gap-2.5 tracking-[0.16em]',
  }

  const baseClasses = `inline-flex items-center justify-center rounded-full uppercase font-bold transition-all duration-200 cursor-pointer select-none disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none ${
    fullWidth ? 'w-full' : ''
  } ${variantMap[variant] || variantMap.primary} ${sizeMap[size] || sizeMap.md} ${className}`

  const iconElement = loading ? (
    <i className="fa-solid fa-circle-notch animate-spin" />
  ) : icon ? (
    <i className={`fa-solid ${icon}`} />
  ) : null

  const content = (
    <>
      {iconPosition === 'left' && iconElement}
      <span>{children}</span>
      {iconPosition === 'right' && iconElement}
    </>
  )

  if (to && !disabled && !loading) {
    return (
      <Link to={to} className={baseClasses} onClick={onClick} {...props}>
        {content}
      </Link>
    )
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={baseClasses}
      onClick={onClick}
      {...props}
    >
      {content}
    </button>
  )
}
