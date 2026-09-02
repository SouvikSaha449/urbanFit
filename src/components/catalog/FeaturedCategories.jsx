import { Link } from 'react-router-dom'
import { useCategories } from '../../contexts/CategoryContext'

const curatedFeaturedCategories = [
  {
    displayName: "Women's Dresses",
    slug: 'womens-dresses',
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop',
  },
  {
    displayName: "Men's Shirts",
    slug: 'mens-shirts',
    imageUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
  },
  {
    displayName: "Women's Shoes",
    slug: 'womens-shoes',
    imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800&auto=format&fit=crop',
  },
  {
    displayName: "Men's Shoes",
    slug: 'mens-shoes',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop',
  },
  {
    displayName: 'Tops',
    slug: 'tops',
    imageUrl: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800&auto=format&fit=crop',
  },
]

function CategoryCard({ category }) {
  return (
    <Link
      to={`/products?category=${category.slug}`}
      className="group relative aspect-3/4 overflow-hidden transition-shadow duration-300 hover:shadow-xl"
    >
      <img
        src={category.imageUrl}
        alt={category.displayName}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>
      <div className="relative flex h-full items-end justify-center p-6">
        <h3 className="text-xl font-bold uppercase text-white text-center">{category.displayName}</h3>
      </div>
    </Link>
  )
}

export default function FeaturedCategories() {
  const { categories: dummyJsonAvailableCategories, loading, error } = useCategories()
  const displayCategories = curatedFeaturedCategories.filter((curatedCat) =>
    dummyJsonAvailableCategories.includes(curatedCat.slug)
  )

  if (loading) {
    return (
      <section className="bg-white py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-extrabold uppercase tracking-wider text-brand-darker mb-10">
            Featured Categories
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {[...Array(curatedFeaturedCategories.length)].map((_, i) => (
              <div key={i} className="aspect-3/4 bg-gray-200 animate-pulse rounded-lg"></div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="bg-white py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center text-red-500">
          Error loading categories. Please try again later.
        </div>
      </section>
    )
  }

  return (
    <section className="bg-white py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-center text-3xl font-extrabold uppercase tracking-wider text-brand-darker mb-10">
          Featured Categories
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {displayCategories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}
