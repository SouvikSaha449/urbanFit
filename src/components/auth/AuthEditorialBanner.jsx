/**
 * AuthEditorialBanner — Left-hand Editorial Brand Campaign Canvas with Member Privileges
 */
export default function AuthEditorialBanner() {
  return (
    <div className="relative hidden lg:flex lg:col-span-5 xl:col-span-5 flex-col justify-between p-8 xl:p-12 overflow-hidden bg-[#1c1713] text-white select-none">
      {/* Background Editorial Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35 filter saturate-80"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1c1713] via-[#1c1713]/70 to-transparent" />

      {/* Top Brand Tag */}
      <div className="relative z-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#d4c3b3]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#b0875a] animate-pulse" />
          UrbanFit Member Club
        </span>
        <h2 className="mt-4 text-2xl lg:text-3xl font-extrabold uppercase tracking-[0.08em] leading-tight text-white">
          Elevate Your Daily Wardrobe
        </h2>
        <p className="mt-2 text-xs lg:text-sm text-[#d4c3b3] leading-relaxed">
          Curated tailoring, conscious fabrics, and effortless silhouettes crafted for modern living.
        </p>
      </div>

      {/* Bottom Member Perks List */}
      <div className="relative z-10 space-y-3.5 pt-12">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d4c3b3]/80">
          Exclusive Member Privileges
        </p>
        <div className="space-y-2.5">
          <div className="flex items-center gap-3 text-xs text-white/90">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-[#d4c3b3] text-[10px] shrink-0">
              🪙
            </span>
            <span>₹250 Welcome Reward credited on registration</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-white/90">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-[#d4c3b3] text-[10px] shrink-0">
              <i className="fa-solid fa-truck-fast" />
            </span>
            <span>Free express delivery on all orders over ₹999</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-white/90">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-[#d4c3b3] text-[10px] shrink-0">
              <i className="fa-solid fa-bell" />
            </span>
            <span>Early 24-hour access to private drops & seasonal sales</span>
          </div>
        </div>
      </div>
    </div>
  )
}
