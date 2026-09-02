import { useState } from 'react'

// Interactive star picker — hover highlights, click selects.
// value: current rating (0-5), onChange: (rating: number) => void
export default function InteractiveStars({ value, onChange }) {
  const [hovered, setHovered] = useState(0)
  const labels = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent']
  const display = hovered || value

  return (
    <div>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => onChange(star)}
            aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
            className="transition-transform hover:scale-110 active:scale-95"
          >
            <i
              className={`${star <= display ? 'fa-solid' : 'fa-regular'} fa-star text-2xl transition-colors ${
                star <= display ? 'text-[#b0875a]' : 'text-[#d9cdc4]'
              }`}
            />
          </button>
        ))}
      </div>
      {display > 0 && (
        <p className="mt-1.5 text-xs font-semibold text-[#b0875a]">{labels[display]}</p>
      )}
    </div>
  )
}
