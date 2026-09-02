import { useOrders } from '../../contexts/OrdersContext'
import { useToast } from '../../contexts/ToastContext'

export default function CouponsTab() {
  const { coupons } = useOrders()
  const { addToast } = useToast()

  function handleCopy(code) {
    navigator.clipboard?.writeText(code)
    addToast({
      message: `Coupon ${code} copied! Apply at checkout.`,
      type: 'success',
      action: { label: 'Shop Now', href: '/products' }
    })
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#1c1713]">
          My Exclusive Vouchers
        </h3>
        <p className="text-[11px] sm:text-xs text-[#8a807a]">Apply these promotional coupons at checkout to enjoy extra savings.</p>
      </div>

      <div className="grid gap-3 sm:gap-4 grid-cols-1 md:grid-cols-2">
        {coupons.map((coupon) => (
          <div
            key={coupon.code}
            className="relative overflow-hidden rounded-[20px] sm:rounded-[22px] border-2 border-dashed border-[#d9cdc4] bg-[#fffaf7] p-4 sm:p-5 shadow-xs hover:border-[#b0875a] transition"
          >
            {/* Cutout notch circles */}
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-[#fffaf7] border-r-2 border-[#d9cdc4]" />
            <div className="absolute -right-3 top-1/2 -translate-y-1/2 h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-[#fffaf7] border-l-2 border-[#d9cdc4]" />

            <div className="flex items-start justify-between gap-2.5">
              <div className="min-w-0 flex-1">
                <span className="rounded-full bg-[#b0875a] px-2.5 py-0.5 text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.12em] text-white">
                  {coupon.discount}
                </span>
                <h4 className="mt-1.5 sm:mt-2 text-xs sm:text-sm font-bold text-[#1c1713] truncate">{coupon.title}</h4>
                <p className="text-[10px] sm:text-[11px] text-[#5d534f] mt-0.5">
                  Valid on orders above <strong>₹{coupon.minSpend.toLocaleString('en-IN')}</strong> · {coupon.category}
                </p>
              </div>
            </div>

            <div className="mt-3.5 sm:mt-4 flex items-center justify-between border-t border-[#efe4dc] pt-2.5 sm:pt-3 text-xs">
              <div className="flex items-center gap-1 text-[9px] sm:text-[10px] text-[#8a807a]">
                <i className="fa-regular fa-clock" />
                <span>Expires {coupon.expires}</span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="rounded-md bg-white border border-[#d9cdc4] px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#1c1713]">
                  {coupon.code}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(coupon.code)}
                  className="rounded-full bg-[#1c1713] px-3 sm:px-3.5 py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.12em] text-white hover:bg-[#b0875a] transition"
                >
                  Copy
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
