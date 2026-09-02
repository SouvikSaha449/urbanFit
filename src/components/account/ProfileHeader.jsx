import { memo } from 'react'

/**
 * ProfileHeader — Unified Luxury User Tier & Account Header Component
 * Responsive UX optimization:
 * - Mobile: Compact icon-only glassmorphic sign out button preventing text overlap
 * - Tablet/Desktop: Full pill with label
 * - Clean fluid flex layouts avoiding any horizontal cramping
 */
const ProfileHeader = memo(function ProfileHeader({ profile, coins, onLogout, onSelectTab }) {
  const initial = profile?.name ? profile.name.charAt(0).toUpperCase() : 'U'
  const coinBalance = coins?.balance ?? 250
  const tierPoints = profile?.tierPoints || 3400
  const nextTierPoints = profile?.nextTierPoints || 5000
  const progressPercent = Math.min(100, Math.round((tierPoints / nextTierPoints) * 100))

  return (
    <div className="relative overflow-hidden rounded-[20px] sm:rounded-[28px] border border-[#efe4dc] bg-gradient-to-br from-[#1c1713] via-[#2c241f] to-[#14100d] p-4 sm:p-6 md:p-8 text-white shadow-xl">
      {/* Decorative Gold Accent glow */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#b0875a]/20 blur-3xl" />

      {/* Main Content: Two Columns on Large, Stacked on Mobile/Tablet */}
      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
        
        {/* Top Header Row: User Info + Mobile SignOut Button */}
        <div className="flex items-center justify-between gap-3 min-w-0">
          <div className="flex items-center gap-3 sm:gap-4.5 min-w-0">
            {/* Avatar */}
            <div className="relative flex h-12 w-12 sm:h-16 sm:w-16 md:h-18 md:w-18 items-center justify-center rounded-full bg-gradient-to-br from-[#b0875a] to-[#d4af37] font-sans text-lg sm:text-2xl md:text-3xl font-extrabold text-white shadow-lg ring-2 sm:ring-4 ring-white/10 shrink-0">
              {initial}
              <span className="absolute bottom-0 right-0 flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-[#3b724e] text-[8px] sm:text-[9px] text-white ring-1 sm:ring-2 ring-[#1c1713]">
                ✓
              </span>
            </div>

            {/* Name, Tier & Email */}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <h1 className="text-base sm:text-xl md:text-2xl font-extrabold tracking-wide text-white truncate max-w-[180px] sm:max-w-[280px] md:max-w-none">
                  {profile?.name || 'UrbanFit Member'}
                </h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#b0875a]/30 px-2 py-0.5 text-[8px] sm:text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#d4af37] border border-[#b0875a]/40 shrink-0">
                  ★ {profile?.tier || 'VIP Tier'}
                </span>
              </div>

              <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs text-[#a99d95] truncate">
                {profile?.email || 'member@urbanfit.com'}
                {profile?.phone ? ` · ${profile.phone}` : ''}
              </p>
            </div>
          </div>

          {/* Mobile-Only Sign Out Icon (Visible below sm) */}
          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              title="Sign Out"
              aria-label="Sign Out"
              className="sm:hidden flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#d4c3b3] hover:border-red-400/50 hover:bg-red-500/15 hover:text-red-300 transition cursor-pointer shrink-0"
            >
              <i className="fa-solid fa-arrow-right-from-bracket text-xs" />
            </button>
          )}
        </div>

        {/* Right Section: Coins Balance & Tablet/Desktop SignOut Button */}
        <div className="flex items-center justify-between sm:justify-end gap-3 self-stretch md:self-auto">
          {/* Loyalty Coins Pill (Clickable -> Opens Wallet) */}
          <button
            type="button"
            onClick={() => onSelectTab?.('wallet')}
            title="Open Wallet & Rewards"
            className="flex-1 sm:flex-initial flex items-center gap-3 rounded-[16px] sm:rounded-[18px] border border-white/10 bg-white/5 hover:border-[#d4af37]/50 hover:bg-white/10 p-2.5 sm:p-3.5 backdrop-blur-md transition cursor-pointer text-left group"
          >
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#b0875a]/20 text-base text-[#d4af37] group-hover:scale-110 transition">
              🪙
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-[#a99d95] group-hover:text-[#d4af37] transition">
                UrbanFit Coins →
              </p>
              <p className="text-sm sm:text-base font-extrabold text-white">
                {coinBalance} Coins{' '}
                <span className="text-[11px] font-medium text-[#b0875a]">(₹{coinBalance})</span>
              </p>
            </div>
          </button>

          {/* Tablet & Desktop Sign Out Button (Hidden on small mobile) */}
          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className="hidden sm:flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#d4c3b3] backdrop-blur-md hover:border-red-400/50 hover:bg-red-500/15 hover:text-red-300 transition cursor-pointer group shadow-xs shrink-0"
            >
              <i className="fa-solid fa-arrow-right-from-bracket text-xs text-[#d4c3b3] group-hover:text-red-300 transition" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </div>

      {/* Integrated VIP Tier Progress Bar */}
      <div className="relative z-10 mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-white/10">
        <div className="flex justify-between text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.12em] text-[#d9cdc4] mb-1.5">
          <span>{profile?.tier || 'Gold Tier'}</span>
          <span>{nextTierPoints - tierPoints} pts to Platinum</span>
          <span>Platinum</span>
        </div>
        <div className="h-1.5 sm:h-2 w-full overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-[#b0875a] transition-all duration-700"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  )
})

export default ProfileHeader
