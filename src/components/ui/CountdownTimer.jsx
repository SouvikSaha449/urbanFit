import { useState, useEffect } from 'react'

/**
 * CountdownTimer — Urgency Flash Sale & Next-Day Dispatch Ticker
 *
 * @param {number} [targetHours=4] - Countdown duration in hours from now
 * @param {string} [label='Offer ends in:']
 * @param {'inline'|'cards'|'compact'} [variant='inline']
 */
export default function CountdownTimer({
  targetHours = 4,
  label = 'Offer ends in',
  variant = 'inline',
  className = '',
}) {
  const [timeLeft, setTimeLeft] = useState(() => targetHours * 3600)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : targetHours * 3600))
    }, 1000)
    return () => clearInterval(timer)
  }, [targetHours])

  const hours = Math.floor(timeLeft / 3600)
  const minutes = Math.floor((timeLeft % 3600) / 60)
  const seconds = timeLeft % 60

  const pad = (n) => String(n).padStart(2, '0')

  if (variant === 'cards') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        {label && (
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#8a807a] mr-1">
            {label}
          </span>
        )}
        <div className="flex items-center gap-1 font-mono text-xs font-bold text-white">
          <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#1c1713]">
            {pad(hours)}
          </span>
          <span className="text-[#1c1713] font-sans">:</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#1c1713]">
            {pad(minutes)}
          </span>
          <span className="text-[#1c1713] font-sans">:</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#b0875a]">
            {pad(seconds)}
          </span>
        </div>
      </div>
    )
  }

  return (
    <span className={`inline-flex items-center gap-1.5 font-bold ${className}`}>
      {label && <span className="text-[#8a807a]">{label}</span>}
      <span className="font-mono text-[#a65f42] tracking-wider">
        {pad(hours)}h : {pad(minutes)}m : {pad(seconds)}s
      </span>
    </span>
  )
}
