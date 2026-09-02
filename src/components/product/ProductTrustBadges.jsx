import { useCurrency } from '../../contexts/CurrencyContext'

export default function ProductTrustBadges({ stock, soldOut }) {
  const { formatPrice } = useCurrency()
  const trustBadges = [
    { icon: 'fa-truck-fast', label: 'Free Delivery', value: `Over ${formatPrice(999)}` },
    { icon: 'fa-rotate-left', label: '30-Day Returns', value: 'Doorstep pickup' },
    { icon: 'fa-box', label: 'Stock Status', value: soldOut ? 'Sold out' : `${stock} in stock` },
  ]

  return (
    <div className="grid grid-cols-3 gap-2.5 pt-1">
      {trustBadges.map(({ icon, label, value }) => (
        <div key={label} className="rounded-[14px] border border-[#efe4dc] bg-[#fffaf7] p-3 text-center">
          <i className={`fa-solid ${icon} text-xs text-[#b0875a]`} />
          <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#8a807a]">{label}</p>
          <p className="mt-0.5 text-[11px] font-semibold text-[#1c1713] truncate">{value}</p>
        </div>
      ))}
    </div>
  )
}
