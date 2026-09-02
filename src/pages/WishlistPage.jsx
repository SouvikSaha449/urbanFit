import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageShell from '../components/ui/PageShell'
import PageHeaderNav from '../components/ui/PageHeaderNav'
import EmptyState from '../components/ui/EmptyState'
import PriceTag from '../components/ui/PriceTag'
import WishlistButton from '../components/ui/WishlistButton'
import { useWishlist } from '../contexts/WishlistContext'
import { useCart } from '../contexts/CartContext'
import { useToast } from '../contexts/ToastContext'

const DEFAULT_SIZES = ['XS', 'S', 'M', 'L', 'XL']

function WishlistCard({ product }) {
  const { addToCart } = useCart()
  const { addToast } = useToast()
  const [selectedSize, setSelectedSize] = useState('')
  const [sizePicking, setSizePicking] = useState(false)
  const [added, setAdded] = useState(false)
  const sizes = Array.isArray(product.sizes) && product.sizes.length > 0 ? product.sizes : DEFAULT_SIZES
  const soldOut = product.stock === 0

  function handleAdd() {
    if (soldOut) return
    if (!selectedSize) { setSizePicking(true); return }
    addToCart({ ...product, selectedSize, selectedColor: product.colors?.[0] ?? 'Default' })
    setAdded(true)
    addToast({ message: `Added ${product.title} (${selectedSize}) to bag`, type: 'success', action: { label: 'View Bag', href: '/cart' } })
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <article className="group flex flex-col rounded-[16px] border border-[#efe4dc] bg-white overflow-hidden shadow-2xs hover:shadow-md transition-shadow">
      {/* Image */}
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden bg-[#f5f1ee] aspect-[3/4]">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {soldOut && (
          <div className="absolute inset-0 bg-[#1c1713]/40 flex items-center justify-center">
            <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#1c1713]">Sold Out</span>
          </div>
        )}
        {/* Remove (Wishlist toggle) */}
        <WishlistButton product={product} variant="floating" size="sm" className="absolute right-2 top-2 !h-8 !w-8" />
      </Link>

      {/* Info */}
      <div className="p-3 space-y-2 flex-1 flex flex-col">
        <div className="min-w-0">
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#8a807a] truncate">
            {product.category?.replaceAll('-', ' ')}
          </p>
          <Link
            to={`/product/${product.id}`}
            className="block text-xs font-semibold text-[#1c1713] hover:text-[#b0875a] transition truncate mt-0.5"
            title={product.title}
          >
            {product.title}
          </Link>
          <PriceTag price={product.price} originalPrice={product.originalPrice} size="xs" showBadge={false} />
        </div>

        {/* Inline size picker */}
        {sizePicking && !selectedSize && (
          <div className="space-y-1 pt-1 border-t border-[#efe4dc]">
            <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-[#8a807a]">Choose Size</p>
            <div className="flex flex-wrap gap-1">
              {sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => { setSelectedSize(s); setSizePicking(false) }}
                  className="h-6 min-w-7 rounded-full border border-[#d9cdc4] bg-[#fffaf7] text-[9px] font-bold text-[#1c1713] hover:border-[#b0875a] transition cursor-pointer px-1.5"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleAdd}
          disabled={soldOut}
          className={`mt-auto w-full rounded-full py-2 text-[10px] font-bold uppercase tracking-[0.12em] transition cursor-pointer flex items-center justify-center gap-1.5 ${
            soldOut
              ? 'bg-[#d9cdc4] text-white cursor-not-allowed'
              : added
                ? 'bg-[#5a8a6a] text-white'
                : 'bg-[#1c1713] text-white hover:bg-[#b0875a]'
          }`}
        >
          <i className={`fa-solid ${added ? 'fa-check' : 'fa-bag-shopping'} text-[9px]`} />
          <span>{soldOut ? 'Sold Out' : added ? 'Added!' : selectedSize ? 'Add to Bag' : 'Quick Add'}</span>
        </button>
      </div>
    </article>
  )
}

export default function WishlistPage() {
  const { items } = useWishlist()
  const { addToCart } = useCart()
  const { addToast } = useToast()

  function handleAddAll() {
    if (items.length === 0) return
    items.forEach((product) => {
      if (product.stock === 0) return
      const sizes = Array.isArray(product.sizes) && product.sizes.length > 0 ? product.sizes : DEFAULT_SIZES
      addToCart({ ...product, selectedSize: sizes[1] ?? sizes[0], selectedColor: product.colors?.[0] ?? 'Default' })
    })
    addToast({
      message: `${items.filter(p => p.stock > 0).length} items added to bag from wishlist`,
      type: 'success',
      action: { label: 'View Bag', href: '/cart' }
    })
  }

  return (
    <PageShell py="py-6 sm:py-10 md:py-14">
      <PageHeaderNav
        backTo="/products"
        backLabel="Back to Shop"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Wishlist' }
        ]}
      />

      <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">UrbanFit</p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em] text-[#1c1713] md:text-4xl">
            Your wishlist
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#5d534f]">
            {items.length} {items.length === 1 ? 'saved piece' : 'saved pieces'}
          </p>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={handleAddAll}
            className="self-center sm:self-auto flex items-center gap-2 rounded-full bg-[#1c1713] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b0875a] transition shadow-md cursor-pointer"
          >
            <i className="fa-solid fa-bag-shopping text-[10px]" />
            Add All to Bag
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon="fa-heart"
          title="Nothing saved yet"
          description="Save the pieces you love and find them here whenever you are ready to style."
          action={{ label: 'Explore Collection', href: '/products' }}
          size="lg"
        />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((product) => (
            <WishlistCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </PageShell>
  )
}
