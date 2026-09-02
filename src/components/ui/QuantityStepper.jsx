/**
 * QuantityStepper — Bounded Increment/Decrement Counter Primitive
 *
 * @param {number} value - Current count
 * @param {Function} onChange - (newQty: number) => void
 * @param {number} [min=1]
 * @param {number} [max=10]
 * @param {'sm'|'md'|'lg'} [size='sm']
 */
export default function QuantityStepper({
  value = 1,
  onChange,
  min = 1,
  max = 10,
  size = 'sm',
  className = '',
}) {
  function handleDecrement(e) {
    e.preventDefault()
    e.stopPropagation()
    if (value > min) onChange(value - 1)
  }

  function handleIncrement(e) {
    e.preventDefault()
    e.stopPropagation()
    if (value < max) onChange(value + 1)
  }

  const sizeMap = {
    sm: {
      container: 'px-1.5 py-0.5 text-xs',
      btn: 'h-5 w-5 text-xs',
      num: 'w-6 text-xs',
    },
    md: {
      container: 'px-2 py-1 text-sm',
      btn: 'h-7 w-7 text-sm',
      num: 'w-8 text-sm',
    },
    lg: {
      container: 'px-3 py-1.5 text-base',
      btn: 'h-9 w-9 text-base',
      num: 'w-10 text-base',
    },
  }

  const s = sizeMap[size] || sizeMap.sm

  return (
    <div
      className={`inline-flex items-center rounded-full border border-[#d9cdc4] bg-[#fffaf7] select-none ${s.container} ${className}`}
    >
      <button
        type="button"
        onClick={handleDecrement}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={`flex ${s.btn} items-center justify-center rounded-full font-bold text-[#8a807a] transition hover:text-[#1c1713] hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer active:scale-90`}
      >
        −
      </button>

      <span className={`text-center font-bold text-[#1c1713] ${s.num}`}>
        {value}
      </span>

      <button
        type="button"
        onClick={handleIncrement}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={`flex ${s.btn} items-center justify-center rounded-full font-bold text-[#8a807a] transition hover:text-[#1c1713] hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer active:scale-90`}
      >
        +
      </button>
    </div>
  )
}
