/**
 * Badge — Standardized Status, Promo, & Stock Indicator Primitive
 *
 * @param {'sale'|'success'|'warning'|'error'|'gold'|'neutral'|'dark'} [variant='neutral']
 * @param {'xs'|'sm'|'md'} [size='sm']
 * @param {boolean} [dot=false] - Optional live pulsing status dot
 * @param {React.ReactNode} children
 */
export default function Badge({
  variant = 'neutral',
  size = 'sm',
  dot = false,
  children,
  className = '',
}) {
  const variantMap = {
    sale: 'bg-[#1c1713] text-white shadow-xs',
    success: 'bg-[#f2f8f4] text-[#3b724e] border border-[#3b724e]/20',
    warning: 'bg-[#fdf6ed] text-[#b0875a] border border-[#fae3c6]',
    error: 'bg-[#fdf2f0] text-[#a65f42] border border-[#f5c7be]',
    gold: 'bg-[#b0875a] text-white shadow-xs',
    neutral: 'bg-[#f7f2ee] text-[#5d534f] border border-[#efe4dc]',
    dark: 'bg-[#1c1713] text-white',
  }

  const dotColorMap = {
    sale: 'bg-white',
    success: 'bg-[#3b724e]',
    warning: 'bg-[#b0875a]',
    error: 'bg-[#a65f42]',
    gold: 'bg-white',
    neutral: 'bg-[#8a807a]',
    dark: 'bg-[#b0875a]',
  }

  const sizeMap = {
    xs: 'text-[8px] px-1.5 py-0.5 tracking-[0.08em]',
    sm: 'text-[9px] sm:text-[10px] px-2.5 py-0.5 tracking-[0.1em]',
    md: 'text-xs px-3 py-1 tracking-[0.12em]',
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-extrabold uppercase shrink-0 select-none ${
        variantMap[variant] || variantMap.neutral
      } ${sizeMap[size] || sizeMap.sm} ${className}`}
    >
      {dot && (
        <span
          className={`h-1.5 w-1.5 rounded-full animate-pulse ${
            dotColorMap[variant] || 'bg-current'
          }`}
        />
      )}
      {children}
    </span>
  )
}
