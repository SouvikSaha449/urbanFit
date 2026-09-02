export default function RouteLoader() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#fffaf7]">
      {/* Top progress line */}
      <div className="fixed top-0 left-0 right-0 h-1 z-[9999] overflow-hidden bg-[#efe4dc]">
        <div className="h-full bg-gradient-to-r from-[#b0875a] via-[#1c1713] to-[#b0875a] animate-pulse w-full" />
      </div>

      <div className="flex flex-col items-center gap-4">
        {/* Animated Brand Logo Mark */}
        <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#1c1713] text-white shadow-lg">
          <span className="font-sans text-lg font-extrabold tracking-widest text-[#b0875a]">
            UF
          </span>
          <div className="absolute inset-0 rounded-full border-2 border-[#b0875a] border-t-transparent animate-spin" />
        </div>

        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#8a807a] animate-pulse">
          UrbanFit Luxury Apparel
        </p>
      </div>
    </div>
  )
}
