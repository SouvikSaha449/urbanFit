export default function MarqueeTicker() {
  const items = [
    'SUSTAINABLE EUROPEAN LINEN',
    'FREE EXPRESS DELIVERY ON ORDERS OVER ₹999',
    '30-DAY DOORSTEP RETURNS & EXCHANGES',
    'CASH ON DELIVERY AVAILABLE ACROSS 18,000+ PIN CODES',
    'HANDCRAFTED PERFECTION · DESIGNED IN BENGALURU',
    '100% GOTS CERTIFIED ORGANIC COTTON'
  ]

  return (
    <div className="relative overflow-hidden bg-[#1c1713] py-3.5 border-y border-[#3d322b] text-white">
      <div className="flex w-max animate-marquee gap-8 items-center text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#d9cdc4]">
        {items.concat(items).map((text, idx) => (
          <div key={idx} className="flex items-center gap-8 shrink-0">
            <span>{text}</span>
            <span className="text-[#b0875a] text-[10px]">✦</span>
          </div>
        ))}
      </div>
    </div>
  )
}
