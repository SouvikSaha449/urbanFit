import { useState } from 'react'
import { useCart } from '../../contexts/CartContext'
import { useToast } from '../../contexts/ToastContext'
import PriceTag from '../ui/PriceTag'
import PincodeChecker from './PincodeChecker'
import ShareProductModal from './ShareProductModal'
import StickyMobileBar from './StickyMobileBar'
import ProductActions from './ProductActions'
import ProductTrustBadges from './ProductTrustBadges'
import ProductAccordions from './ProductAccordions'

const DEFAULT_SIZES = ['XS', 'S', 'M', 'L', 'XL']

export default function ProductInfo({ product, selectedColor: controlledColor, onColorChange }) {
  const { addToCart } = useCart()
  const { addToast } = useToast()
  const [selectedColorState, setSelectedColor] = useState(product.colors?.[0] ?? 'Default')
  const selectedColor = controlledColor || selectedColorState
  const [selectedSize, setSelectedSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [showShareModal, setShowShareModal] = useState(false)
  const [sizeError, setSizeError] = useState(false)
  const [addedFeedback, setAddedFeedback] = useState(false)

  const sizes = Array.isArray(product.sizes) && product.sizes.length > 0
    ? product.sizes
    : product.category?.includes('shoes')
      ? (product.group === 'women' ? ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'] : ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'])
      : DEFAULT_SIZES

  const soldOut = product.stock === 0

  function handleAddToBag() {
    if (soldOut) return
    if (!selectedSize) {
      setSizeError(true)
      return
    }
    setSizeError(false)
    addToCart({ ...product, selectedSize, selectedColor, quantity })
    setAddedFeedback(true)
    addToast({
      message: `Added ${quantity}× ${product.title} (${selectedSize} · ${selectedColor}) to bag`,
      type: 'success',
      action: { label: 'View Bag', href: '/cart' },
    })
    window.setTimeout(() => setAddedFeedback(false), 2000)
  }

  function handleSelectColor(color, index) {
    setSelectedColor(color)
    if (typeof onColorChange === 'function') {
      onColorChange(color, index)
    }
  }

  return (
    <>
      <div className="md:sticky md:top-28 lg:sticky lg:top-28 space-y-5 text-left w-full min-w-0">

        <div className="space-y-1.5">
          <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">
            {product.category.replaceAll('-', ' ')}
          </p>

          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.06em] text-[#1c1713]">
            {product.title}
          </h1>

          <div className="flex items-center gap-1.5 text-xs text-[#5d534f] pt-0.5">
            <span className="text-[#b0875a]">★</span>
            <span className="font-bold text-[#1c1713]">{product.rating}</span>
            <span className="text-[#8a807a]">({product.reviews} reviews)</span>
          </div>
        </div>

        {/* 2. Price Block */}
        <div className="space-y-1 border-y border-[#efe4dc]/70 py-3">
          <PriceTag
            price={product.price}
            originalPrice={product.originalPrice}
            size="xl"
          />
          <p className="text-[10px] text-[#8a807a]">Inclusive of all taxes · Free express shipping over ₹999</p>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm leading-relaxed text-[#4d4541]">{product.description}</p>

        {/* 3. Action Controls (Sizes, Colors, Quantity, Add to Bag, Notify Me) */}
        <ProductActions
          product={product}
          sizes={sizes}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          onSelectColor={handleSelectColor}
          selectedSize={selectedSize}
          setSelectedSize={setSelectedSize}
          quantity={quantity}
          setQuantity={setQuantity}
          sizeError={sizeError}
          setSizeError={setSizeError}
          soldOut={soldOut}
          addedFeedback={addedFeedback}
          onAddToBag={handleAddToBag}
          onOpenShare={() => setShowShareModal(true)}
        />

        {/* 4. Pincode Estimator */}
        <PincodeChecker />

        {/* 5. Editorial Accordion Drawers */}
        <ProductAccordions product={product} />

        {/* 6. Trust Badges Strip */}
        <ProductTrustBadges stock={product.stock} soldOut={soldOut} />
      </div>

      {/* Sticky Mobile Add to Bag Bar */}
      <StickyMobileBar
        product={product}
        selectedSize={selectedSize}
        onSelectSize={(s) => {
          setSelectedSize(s)
          setSizeError(false)
        }}
        onAddToCart={handleAddToBag}
        sizes={sizes}
        soldOut={soldOut}
        isAdded={addedFeedback}
      />

      {/* Share Modal */}
      <ShareProductModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        product={product}
      />
    </>
  )
}
