import { Link } from 'react-router-dom'
import ProductCard from '../product/ProductCard'

// "Trending now / Fresh essentials" product grid with View all link
export default function FreshEssentialsSection({ products }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:py-12 md:py-16">
      <div className="mb-6 sm:mb-8 flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">Trending now</p>
          <h2 className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#1c1713]">
            Fresh essentials
          </h2>
        </div>
        <Link
          to="/products"
          className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap text-xs font-bold uppercase tracking-[0.12em] text-[#1c1713] transition-colors hover:text-[#b0875a] sm:text-sm"
        >
          View all <span aria-hidden="true" className="text-sm leading-none">→</span>
        </Link>
      </div>

      {/* Responsive Grid: 2 cols on mobile, 3 on tablet, 4 on desktop */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
