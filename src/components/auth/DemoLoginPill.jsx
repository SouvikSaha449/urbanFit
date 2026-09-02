/**
 * DemoLoginPill — 1-Tap Fast VIP Sign-In banner for instant evaluation & preview
 */
export default function DemoLoginPill({ onFastSignIn }) {
  return (
    <div className="rounded-[14px] border border-[#d4c3b3] bg-[#f7eee7] p-3 flex items-center justify-between gap-3 text-left">
      <div className="flex items-center gap-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1c1713] text-white text-xs">
          ★
        </span>
        <div>
          <p className="text-xs font-bold text-[#1c1713]">Demo VIP Account</p>
          <p className="text-[10px] text-[#8a807a]">1-Tap fast sign in for preview</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onFastSignIn}
        className="rounded-full bg-[#1c1713] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b0875a] transition cursor-pointer shrink-0"
      >
        Fast Sign In
      </button>
    </div>
  )
}
