// Displays read-only star icons (filled/outlined) for a given rating.
// size: 'sm' | 'lg'
export default function StarRating({ rating, size = 'sm' }) {
  return (
    <span className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <i
          key={s}
          className={`${s <= rating ? 'fa-solid' : 'fa-regular'} fa-star ${
            size === 'lg' ? 'text-base' : 'text-xs'
          } text-[#b0875a]`}
        />
      ))}
    </span>
  )
}
