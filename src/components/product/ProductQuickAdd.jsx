export default function ProductQuickAdd({
  sizes,
  selectedSize,
  onSelectSize,
  onConfirmAdd,
}) {
  return (
    <div className="space-y-1 border-t border-[#efe4dc] pt-1.5 animate-in fade-in duration-150">
      <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-[#8a807a]">Choose Size</p>
      <div className="grid grid-cols-5 gap-0.5">
        {sizes.map((size) => (
          <button
            key={size}
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onSelectSize(size)
            }}
            className={`h-5 rounded border text-[7.5px] font-bold transition cursor-pointer ${
              selectedSize === size
                ? 'border-[#1c1713] bg-[#1c1713] text-white'
                : 'border-[#d9cdc4] bg-[#fffaf7] text-[#1c1713] hover:border-[#b0875a]'
            }`}
          >
            {size}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={onConfirmAdd}
        className="w-full mt-0.5 rounded-full bg-[#1c1713] py-1 text-[8px] font-bold uppercase tracking-[0.12em] text-white hover:bg-[#b0875a] transition cursor-pointer"
      >
        Confirm &amp; Add
      </button>
    </div>
  )
}
