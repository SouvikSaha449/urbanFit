import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#1c1713] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 md:px-6 md:py-10 lg:min-h-[620px] lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
        <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center text-center lg:mx-0 lg:items-start lg:text-left">
          <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-[#f1d5b0]">Fresh for the season</p>
          <h1 className="mt-3 text-4xl font-extrabold uppercase leading-[0.92] tracking-[0.08em] text-white sm:text-5xl md:mt-4 md:text-5xl lg:text-7xl">
            Elevate
            <span className="mt-2 block text-[#d7b895]">your daily</span>
            <span className="mt-2 block">uniform</span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-[#f2e9e3] sm:text-base md:mt-6 md:text-lg md:leading-7 lg:mx-0">
            Premium essentials for work, weekends, and every moment in between. Designed to move with you and look polished everyday.
          </p>

          <div className="mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5">
            <Link
              href="/products?group=men"
              className="inline-flex items-center justify-center rounded-full bg-[#b0875a] px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#c79d6a] no-underline shadow-md"
            >
              Shop Men
            </Link>
            <Link
              href="/products?group=women"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.16em] text-[#f5f0ea] transition hover:bg-white/10 hover:border-white no-underline"
            >
              Shop Women
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center text-xs font-bold uppercase tracking-[0.14em] text-[#d7b895] hover:text-white transition py-2 sm:px-2 no-underline"
            >
              All Collections →
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#e8ddd4] sm:mt-8 lg:justify-start">
            <span className="rounded-full border border-white/20 bg-white/5 px-3 py-2">Free shipping over ₹999</span>
            <span className="rounded-full border border-white/20 bg-white/5 px-3 py-2">30-day returns</span>
            <span className="rounded-full border border-white/20 bg-white/5 px-3 py-2">Cash on delivery</span>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-center lg:justify-end">
          <div className="relative h-[350px] w-full max-w-[500px] sm:h-[420px] lg:h-[480px]">
            <div
              className="absolute inset-0 rounded-[30px] bg-cover bg-center shadow-2xl"
              style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop')"
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
