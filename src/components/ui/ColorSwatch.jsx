import { getColorMeta } from '../../utils/colors'

export default function ColorSwatch({
  color,
  selected = false,
  onClick,
  size = 'md', // 'sm' | 'md' | 'lg'
  showLabel = false,
  className = '',
}) {
  const meta = getColorMeta(color)

  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-7 w-7',
    lg: 'h-9 w-9',
  }

  const innerSizes = {
    sm: 'h-3.5 w-3.5',
    md: 'h-5.5 w-5.5',
    lg: 'h-7 w-7',
  }

  return (
    <button
      type="button"
      onClick={onClick}
      title={meta.label}
      aria-label={`Select color ${meta.label}`}
      aria-pressed={selected}
      className={`group relative flex items-center justify-center rounded-full transition-all duration-200 cursor-pointer ${
        sizeClasses[size] || sizeClasses.md
      } ${
        selected
          ? 'ring-2 ring-[#1c1713] ring-offset-2 ring-offset-white scale-105'
          : 'hover:scale-110 hover:ring-1 hover:ring-[#d9cdc4]'
      } ${className}`}
    >
      <span
        className={`block rounded-full shadow-inner transition-transform duration-200 ${
          innerSizes[size] || innerSizes.md
        } ${meta.border ? 'border border-[#d9cdc4]' : ''}`}
        style={{ backgroundColor: meta.hex }}
      />

      {showLabel && (
        <span className="sr-only">{meta.label}</span>
      )}
    </button>
  )
}
