/**
 * MemberPerkCallout — Highlight banner for the ₹250 welcome coins incentive
 */
export default function MemberPerkCallout() {
  return (
    <div className="rounded-[16px] border border-[#d4c3b3] bg-[#f7eee7] p-3.5 space-y-1.5 shadow-2xs text-left">
      <div className="flex items-center gap-2">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1c1713] text-white text-[9px]">
          🪙
        </span>
        <p className="text-xs font-bold text-[#1c1713]">
          Instant ₹250 Member Welcome Reward
        </p>
      </div>
      <p className="text-[11px] text-[#5d534f] leading-relaxed">
        Create your account today to receive 250 UrbanFit Coins, free express delivery, and private drop invitations.
      </p>
    </div>
  )
}
