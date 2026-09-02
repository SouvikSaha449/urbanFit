import { Link } from 'react-router-dom'
import ProductCard from './ProductCard'
import SectionHeading from '../ui/SectionHeading'

// "Complete the look" row — related products from same gender group.
export default function RelatedProducts({ products, group }) {
  if (!products || products.length === 0) return null

  return (
    <section className="mt-14 sm:mt-16 max-w-6xl mx-auto">
      <div className="mb-6 flex items-end justify-between gap-4">
        <SectionHeading label="Curated for You" title="You May Also Like" />
        <Link
          to={`/products?group=${group}`}
          className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-bold uppercase tracking-[0.14em] text-[#1c1713] transition hover:text-[#b0875a]"
        >
          View all <span className="text-base leading-none">→</span>
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
