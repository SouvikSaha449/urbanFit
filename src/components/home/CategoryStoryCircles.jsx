import { Link } from 'react-router-dom'

const CATEGORY_STORIES = [
  {
    name: 'Linen Shirts',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=300&q=80',
    link: '/products?category=mens-shirts',
    tag: 'Trending'
  },
  {
    name: 'Day Dresses',
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=300&q=80',
    link: '/products?category=womens-dresses',
    tag: 'New'
  },
  {
    name: 'Tailored Pants',
    image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=300&q=80',
    link: '/products?category=mens-pants',
    tag: 'Classic'
  },
  {
    name: 'Organic Tees',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=300&q=80',
    link: '/products?category=mens-shirts',
    tag: 'Essentials'
  },
  {
    name: 'Women Edit',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    link: '/products?group=women',
    tag: 'Capsule'
  },
  {
    name: 'Men Edit',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    link: '/products?group=men',
    tag: 'Curated'
  }
]

export default function CategoryStoryCircles() {
  return (
    <section className="border-b border-[#efe4dc] bg-[#fffaf7] py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4">
        {/* Horizontal touch scroll strip */}
        <div className="flex items-center justify-start sm:justify-center gap-4 sm:gap-8 overflow-x-auto no-scrollbar pb-1">
          {CATEGORY_STORIES.map((cat, idx) => (
            <Link
              key={idx}
              to={cat.link}
              className="group flex flex-col items-center gap-2 shrink-0 cursor-pointer text-center"
            >
              <div className="relative">
                {/* Ring container */}
                <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-full p-[2px] ring-2 ring-[#b0875a]/40 transition-all duration-300 group-hover:ring-[#b0875a] group-hover:scale-105 shadow-sm bg-white">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                {/* Mini Tag Badge */}
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-[#1c1713] px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-white shadow-xs group-hover:bg-[#b0875a] transition">
                  {cat.tag}
                </span>
              </div>

              <span className="mt-1 text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em] text-[#1c1713] transition group-hover:text-[#b0875a]">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
