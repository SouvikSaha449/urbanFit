import { useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useCartActions } from '../../contexts/CartContext'
import { useToast } from '../../contexts/ToastContext'
import StarRating from '../ui/StarRating'
import ColorSwatch from '../ui/ColorSwatch'
import SizeGuide from '../product/SizeGuide'
import BaseModal from '../ui/BaseModal'
import PriceTag from '../ui/PriceTag'
import WishlistButton from '../ui/WishlistButton'
import Button from '../ui/Button'

const SIZES = ['XS', 'S', 'M', 'L', 'XL']

export default function QuickViewModal({ product, initialColor, initialColorIndex = 0, isOpen, onClose }) {
  const { addToCart } = useCartActions()
  const { addToast } = useToast()
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState(initialColor || product?.colors?.[0] || 'Default')
  const [colorIndex, setColorIndex] = useState(initialColorIndex || 0)
  const [sizeError, setSizeError] = useState(false)
  const [added, setAdded] = useState(false)
  const [showSizeGuide, setShowSizeGuide] = useState(false)

  if (!product) return null

  const sizes = Array.isArray(product.sizes) && product.sizes.length > 0
    ? product.sizes
    : product.category?.includes('shoes')
      ? (product.group === 'women' ? ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'] : ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'])
      : SIZES

  const activeImage = (product.images && product.images[colorIndex]) || product.image
  const soldOut = product.stock === 0

  const handleAddToBag = () => {
    if (!selectedSize) {
      setSizeError(true)
      return
    }
    addToCart({ ...product, selectedSize, selectedColor })
    setSizeError(false)
    setAdded(true)
    addToast({
      message: `Added ${product.title} (${selectedSize}) to bag`,
      type: 'success',
      action: { label: 'View Bag', href: '/cart' },
    })
    setTimeout(() => {
      setAdded(false)
      onClose()
    }, 800)
  }

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="max-w-3xl"
      hideHeader
      panelClassName="p-4 sm:p-6 md:p-8"
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close quick view"
        className="absolute right-3 top-3 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 border border-[#efe4dc] text-[#8a807a] hover:text-[#1c1713] transition shadow-2xs cursor-pointer"
      >
        <i className="fa-solid fa-xmark text-xs" />
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 items-start text-left">
        {/* Product Media */}
        <div className="relative overflow-hidden rounded-[16px] sm:rounded-[18px] bg-[#f5f1ee] h-48 sm:h-auto sm:aspect-[3/4] w-full">
          <img
            src={activeImage}
            alt={product.title}
            className="h-full w-full object-cover object-top transition-all duration-300"
          />
          <div className="absolute left-3 top-3">
            <WishlistButton product={product} size="md" />
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">
              {product.category}
            </p>
            <h2 className="text-xl font-bold uppercase tracking-wide text-[#1c1713] mt-1">
              {product.title}
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <StarRating rating={product.rating || 4.8} reviewsCount={product.reviews || 42} />
            </div>
          </div>

          <PriceTag price={product.price} originalPrice={product.originalPrice} size="lg" />

          <p className="text-xs text-[#5d534f] leading-relaxed line-clamp-3">
            {product.description}
          </p>

          {/* Color Selector */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-2">
                Colour: <span className="text-[#1c1713]">{selectedColor}</span>
              </p>
              <div className="flex gap-2">
                {product.colors.map((color, idx) => (
                  <ColorSwatch
                    key={color}
                    color={color}
                    selected={selectedColor === color}
                    onClick={() => {
                      setSelectedColor(color)
                      setColorIndex(idx)
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Size Selector */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a]">
                Select Size {sizeError && <span className="text-[#a65f42]">(Please select a size)</span>}
              </p>
              <SizeGuide
                isOpen={showSizeGuide}
                onOpen={() => setShowSizeGuide(true)}
                onClose={() => setShowSizeGuide(false)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    setSelectedSize(size)
                    setSizeError(false)
                  }}
                  className={`h-10 min-w-11 px-3 rounded-full border text-xs font-bold transition cursor-pointer flex items-center justify-center ${
                    selectedSize === size
                      ? 'border-[#1c1713] bg-[#1c1713] text-white shadow-xs'
                      : sizeError
                        ? 'border-[#f5c7be] bg-[#fdf2f0] text-[#a65f42]'
                        : 'border-[#d9cdc4] bg-[#fffaf7] text-[#4d4541] hover:border-[#b0875a]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 space-y-2">
            <Button
              fullWidth
              size="lg"
              onClick={handleAddToBag}
              disabled={soldOut}
              loading={added}
            >
              {soldOut ? 'Sold Out' : added ? 'Added to Bag!' : 'Add to Bag'}
            </Button>

            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="block text-center text-xs font-bold uppercase tracking-wider text-[#8a807a] hover:text-[#1c1713] transition pt-1"
            >
              View Full Product Details →
            </Link>
          </div>
        </div>
      </div>
    </BaseModal>
  )
}
