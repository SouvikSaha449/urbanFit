import { Link } from 'react-router-dom'
import { useOrders } from '../../contexts/OrdersContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { useToast } from '../../contexts/ToastContext'

export default function OverviewTab({ onSelectTab }) {
  const { profile, orders, coins, coupons } = useOrders()
  const { items: wishlistItems } = useWishlist()
  const { addToast } = useToast()

  const activeOrder = orders.find((o) => o.status !== 'Delivered' && o.status !== 'Cancelled') || orders[0]
  const tierProgress = profile?.tierPoints && profile?.nextTierPoints
    ? Math.min(100, Math.round((profile.tierPoints / profile.nextTierPoints) * 100))
    : 68

  const referralCode = (profile?.name ? profile.name.split(' ')[0] : profile?.email ? profile.email.split('@')[0] : 'URBAN')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 10) + '300'

  function copyReferralCode() {
    navigator.clipboard?.writeText(referralCode)
    addToast({
      message: `Referral code ${referralCode} copied to clipboard!`,
      type: 'success'
    })
  }

  return (
    <div className="space-y-4 sm:space-y-6">

      {/* Quick Stats Grid: 2 cols on mobile, 4 cols on tablet and desktop */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 md:grid-cols-4">
        {[
          { label: 'Total Orders', value: orders.length, icon: 'fa-box', tab: 'orders' },
          { label: 'Wishlist Items', value: wishlistItems.length, icon: 'fa-heart', link: '/wishlist' },
          { label: 'Active Coupons', value: coupons.length, icon: 'fa-tag', tab: 'coupons' },
          { label: 'UrbanFit Coins', value: `₹${coins?.balance || 750}`, icon: 'fa-coins', tab: 'wallet' },
        ].map((item, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => (item.tab ? onSelectTab(item.tab) : null)}
            className="flex flex-col items-center justify-center rounded-[18px] sm:rounded-[20px] border border-[#efe4dc] bg-[#fffaf7] p-3.5 sm:p-4 text-center transition hover:border-[#b0875a] hover:bg-white active:scale-98"
          >
            <i className={`fa-solid ${item.icon} text-sm sm:text-base text-[#b0875a] mb-1 sm:mb-1.5`} />
            <p className="text-base sm:text-lg font-bold text-[#1c1713]">{item.value}</p>
            <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#8a807a] mt-0.5">{item.label}</p>
          </button>
        ))}
      </div>

      {/* Active Shipment Tracker Snapshot */}
      {activeOrder && (
        <div className="rounded-[20px] sm:rounded-[24px] border border-[#efe4dc] bg-white p-4 sm:p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efe4dc] pb-3.5 sm:pb-4">
            <div>
              <span className="rounded-full bg-[#f7eee7] px-2.5 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.12em] text-[#b0875a]">
                Active Shipment
              </span>
              <h3 className="mt-1 text-sm sm:text-base font-bold text-[#1c1713]">
                Order {activeOrder.id} · <span className="text-[#b0875a]">{activeOrder.status}</span>
              </h3>
            </div>
            <Link
              to={`/track-order?id=${activeOrder.id}`}
              className="rounded-full bg-[#1c1713] px-3.5 py-1.5 sm:px-4 sm:py-2 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b0875a] transition shrink-0"
            >
              Track Live
            </Link>
          </div>

          <div className="mt-3.5 sm:mt-4 flex items-center gap-3 sm:gap-4">
            <img
              src={activeOrder.items[0]?.image}
              alt={activeOrder.items[0]?.title}
              className="h-12 w-11 sm:h-14 sm:w-12 rounded-[10px] object-cover bg-[#f7f2ee] shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-[#1c1713] truncate">{activeOrder.items[0]?.title}</p>
              <p className="text-[10px] sm:text-[11px] text-[#8a807a] mt-0.5 truncate">
                {activeOrder.items.length > 1 ? `+ ${activeOrder.items.length - 1} other item(s)` : '1 item'} · Expected {activeOrder.estimatedDelivery}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Referral Banner */}
      <div className="rounded-[20px] sm:rounded-[24px] border border-[#efe4dc] bg-[#fffaf7] p-5 sm:p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
        <div className="space-y-1 text-center sm:text-left w-full sm:w-auto">
          <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">Invite &amp; Earn</span>
          <h3 className="text-lg sm:text-xl font-bold uppercase tracking-[0.06em] text-[#1c1713]">Give ₹300, Get ₹300</h3>
          <p className="text-[11px] sm:text-xs text-[#5d534f] max-w-md">
            Share your code with friends. When they order, you both get ₹300 in UrbanFit Coins.
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 bg-white rounded-full border border-[#d9cdc4] p-1.5 pl-3.5 sm:pl-4 w-full sm:w-auto shrink-0 shadow-xs">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1c1713]">{referralCode}</span>
          <button
            type="button"
            onClick={copyReferralCode}
            className="rounded-full bg-[#1c1713] px-3.5 py-1.5 sm:px-4 sm:py-2 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.12em] text-white hover:bg-[#b0875a] transition shrink-0"
          >
            Copy Code
          </button>
        </div>
      </div>
    </div>
  )
}
