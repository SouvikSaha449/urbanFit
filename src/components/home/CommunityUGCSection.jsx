import { Link } from 'react-router-dom'

const COMMUNITY_LOOKS = [
  {
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
    handle: '@ananya.styled',
    productName: 'Structured Linen Shirt',
    price: '₹2,499',
    productId: 1,
    location: 'Mumbai'
  },
  {
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    handle: '@vikram_menswear',
    productName: 'Relaxed Ribbed Knit Tee',
    price: '₹1,699',
    productId: 3,
    location: 'Bengaluru'
  },
  {
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    handle: '@tanya.c',
    productName: 'Minimal Pleated Trouser',
    price: '₹3,299',
    productId: 2,
    location: 'Delhi'
  },
  {
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
    handle: '@rohan_atelier',
    productName: 'Tailored Drawstring Pant',
    price: '₹2,799',
    productId: 4,
    location: 'Hyderabad'
  }
]

export default function CommunityUGCSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14 md:py-18">
      <div className="mb-6 sm:mb-8 flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">Community · #UrbanFitEveryday</p>
          <h2 className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#1c1713]">
            Styled By You
          </h2>
          <p className="text-xs sm:text-sm text-[#5d534f] mt-1">
            Real shoppers, everyday elegance. Tag <strong className="text-[#1c1713]">@urbanfit.in</strong> on Instagram to be featured.
          </p>
        </div>

        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#d9cdc4] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#1c1713] hover:border-[#b0875a] hover:bg-[#fffaf7] transition shadow-2xs"
        >
          <i className="fa-brands fa-instagram text-sm text-[#b0875a]" />
          <span>Follow @UrbanFit</span>
        </a>
      </div>

      {/* UGC Cards Grid: 2 cols on mobile, 4 on tablet/desktop */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {COMMUNITY_LOOKS.map((look, idx) => (
          <div
            key={idx}
            className="group relative overflow-hidden rounded-[18px] sm:rounded-[22px] bg-[#1c1713] aspect-[4/5] shadow-xs"
          >
            <img
              src={look.image}
              alt={`Look by ${look.handle}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Dark gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Top handle badge */}
            <div className="absolute left-2.5 top-2.5">
              <span className="rounded-full bg-black/50 backdrop-blur-md px-2.5 py-1 text-[9px] font-bold text-white tracking-wide">
                {look.handle}
              </span>
            </div>

            {/* Bottom clickable product tag */}
            <div className="absolute inset-x-2.5 bottom-2.5">
              <Link
                to={`/product/${look.productId}`}
                className="flex items-center justify-between gap-1.5 rounded-xl bg-white/95 backdrop-blur-md p-2 text-[#1c1713] transition hover:bg-white shadow-sm"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] sm:text-[11px] font-bold truncate leading-tight">{look.productName}</p>
                  <p className="text-[9px] font-semibold text-[#b0875a]">{look.price}</p>
                </div>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1c1713] text-white text-[9px] shrink-0">
                  <i className="fa-solid fa-arrow-right" />
                </span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
