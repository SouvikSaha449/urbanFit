import { useOrders } from '../../contexts/OrdersContext'
import { useToast } from '../../contexts/ToastContext'

export default function WalletTab() {
  const { profile, coins } = useOrders()
  const { addToast } = useToast()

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

  function shareWhatsApp() {
    const text = encodeURIComponent(`Hey! Use my invite code ${referralCode} on UrbanFit to get ₹300 off your first clothing order: https://urbanfit.in`)
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank')
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Wallet Balance Hero */}
      <div className="rounded-[20px] sm:rounded-[28px] border border-[#efe4dc] bg-gradient-to-br from-[#1c1713] to-[#2b211a] p-5 sm:p-6 md:p-8 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
          <div>
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">UrbanFit Privilege Credits</span>
            <h2 className="mt-1.5 sm:mt-2 text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.06em]">
              🪙 {coins?.balance || 750} Coins
            </h2>
            <p className="mt-1 text-[11px] sm:text-xs text-[#d9cdc4]">
              Available balance: <strong className="text-white">₹{coins?.balance || 750}</strong> (Auto-redeemable at checkout)
            </p>
          </div>

          <div className="rounded-[16px] sm:rounded-[18px] bg-white/10 p-3 sm:p-4 border border-white/15 text-left sm:text-right w-full sm:w-auto">
            <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-[#b0875a]">Conversion Rate</p>
            <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-bold text-white">1 Coin = ₹1.00 INR</p>
            <p className="text-[8px] sm:text-[9px] text-[#a99d95]">No expiry on earned coins</p>
          </div>
        </div>
      </div>

      {/* How to earn coins: 1 col on mobile, 3 cols on tablet/desktop */}
      <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-3">
        {[
          { icon: 'fa-bag-shopping', title: 'Shop & Earn 10%', desc: 'Earn 10% back in coins upon delivery.' },
          { icon: 'fa-star', title: 'Review Purchases', desc: 'Get 100 bonus coins for verified reviews.' },
          { icon: 'fa-user-group', title: 'Invite Friends', desc: 'Earn 300 coins on friend referrals.' },
        ].map((item, idx) => (
          <div key={idx} className="rounded-[18px] sm:rounded-[22px] border border-[#efe4dc] bg-[#fffaf7] p-4 sm:p-5 text-center space-y-1.5 sm:space-y-2">
            <div className="mx-auto flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#f1e8e2] text-[#b0875a] text-xs sm:text-sm">
              <i className={`fa-solid ${item.icon}`} />
            </div>
            <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#1c1713]">{item.title}</h3>
            <p className="text-[10px] sm:text-[11px] leading-4 sm:leading-5 text-[#5d534f]">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Referral Card */}
      <div className="rounded-[20px] sm:rounded-[24px] border border-[#efe4dc] bg-white p-5 sm:p-6 md:p-8 space-y-3.5 sm:space-y-4">
        <div className="flex items-center gap-2 text-[#b0875a]">
          <i className="fa-solid fa-gift text-base sm:text-lg" />
          <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#1c1713]">Referral Program</h3>
        </div>
        <p className="text-[11px] sm:text-xs leading-5 sm:leading-6 text-[#5d534f] max-w-xl">
          Give your friends ₹300 off on their first purchase of ₹1,499+. Once delivered, ₹300 in Coins will be credited to your wallet.
        </p>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
          <div className="flex items-center gap-2 bg-[#fffaf7] rounded-full border border-[#d9cdc4] px-3.5 sm:px-4 py-2">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1c1713]">{referralCode}</span>
          </div>
          <button
            type="button"
            onClick={copyReferralCode}
            className="flex-1 sm:flex-initial text-center rounded-full bg-[#1c1713] px-4 sm:px-5 py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#b0875a] transition"
          >
            Copy Code
          </button>
          <button
            type="button"
            onClick={shareWhatsApp}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 rounded-full bg-[#2e683b] px-4 sm:px-5 py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#23532e] transition"
          >
            <i className="fa-brands fa-whatsapp text-sm" />
            <span>WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Coin History Ledger */}
      <div className="rounded-[20px] sm:rounded-[24px] border border-[#efe4dc] bg-white p-4 sm:p-6">
        <h3 className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#1c1713] mb-3 sm:mb-4">
          Coins Activity History
        </h3>

        <div className="divide-y divide-[#efe4dc]">
          {coins?.history?.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-3 py-3 text-xs">
              <div className="min-w-0 pr-2">
                <p className="font-semibold text-[#1c1713] text-xs truncate">
                  {item.reason ? item.reason.replace(/Atelier Club/gi, 'UrbanFit').replace(/Atelier/gi, 'UrbanFit') : 'Coins activity'}
                </p>
                <p className="text-[10px] text-[#8a807a] mt-0.5">{item.date}</p>
              </div>
              <span className="font-bold text-[#5a8a6a] text-xs sm:text-sm shrink-0">
                +{item.amount} Coins
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
