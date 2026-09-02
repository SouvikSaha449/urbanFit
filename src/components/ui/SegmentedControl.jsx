/**
 * SegmentedControl — Standardized Pill Toggle & Tab Switcher Primitive
 *
 * @param {Array<{ value: string, label: string, icon?: string, badge?: number|string }>} options
 * @param {string} value - Currently active value
 * @param {Function} onChange - (newValue) => void
 * @param {'sm'|'md'|'lg'} [size='md']
 * @param {boolean} [fullWidth=false]
 */
export default function SegmentedControl({
  options = [],
  value,
  onChange,
  size = 'md',
  fullWidth = false,
  className = '',
}) {
  const sizeMap = {
    sm: 'p-0.5 text-[10px] tracking-[0.08em]',
    md: 'p-1 text-xs tracking-[0.1em]',
    lg: 'p-1.5 text-xs sm:text-sm tracking-[0.12em]',
  }

  const optionSizeMap = {
    sm: 'py-1 px-2.5',
    md: 'py-1.5 px-3.5',
    lg: 'py-2 px-5',
  }

  return (
    <div
      role="tablist"
      className={`inline-flex rounded-full border border-[#efe4dc] bg-[#f7f2ee] font-bold uppercase select-none ${
        sizeMap[size] || sizeMap.md
      } ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {options.map((option) => {
        const active = option.value === value

        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={`flex items-center justify-center gap-1.5 rounded-full transition-all duration-200 cursor-pointer ${
              fullWidth ? 'flex-1' : ''
            } ${optionSizeMap[size] || optionSizeMap.md} ${
              active
                ? 'bg-[#1c1713] text-white shadow-xs scale-[1.02]'
                : 'text-[#8a807a] hover:text-[#1c1713] hover:bg-white/50'
            }`}
          >
            {option.icon && (
              <i
                className={`fa-solid ${option.icon} text-[10px] ${
                  active ? 'text-[#b0875a]' : 'text-current'
                }`}
              />
            )}
            <span>{option.label}</span>
            {option.badge !== undefined && (
              <span
                className={`rounded-full px-1.5 py-0.2 text-[9px] font-extrabold ${
                  active ? 'bg-white/20 text-white' : 'bg-[#e8ddd5] text-[#1c1713]'
                }`}
              >
                {option.badge}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
