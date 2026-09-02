import { useState } from 'react'
import SizeGuide from './SizeGuide'
import ColorSwatch from '../ui/ColorSwatch'
import WishlistButton from '../ui/WishlistButton'
import { useToast } from '../../contexts/ToastContext'

export default function ProductActions({
  product,
  sizes,
  selectedColor,
  setSelectedColor,
  onSelectColor,
  selectedSize,
  setSelectedSize,
  quantity,
  setQuantity,
  sizeError,
  setSizeError,
  soldOut,
  addedFeedback,
  onAddToBag,
  onOpenShare,
}) {
  const { addToast } = useToast()
  const [showSizeGuide, setShowSizeGuide] = useState(false)
  const [notifyEmail, setNotifyEmail] = useState('')
  const [notifySubmitted, setNotifySubmitted] = useState(false)

  return (
    <div className="space-y-5">
      {/* Colour selection */}
      <div className="space-y-2.5">
        <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#8a807a]">
          Colour — <span className="font-semibold text-[#1c1713] capitalize">{selectedColor}</span>
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {product.colors?.map((color, idx) => (
            <ColorSwatch
              key={color}
              color={color}
              size="lg"
              selected={selectedColor === color}
              onClick={() => {
                setSelectedColor(color)
                if (typeof onSelectColor === 'function') {
                  onSelectColor(color, idx)
                }
              }}
            />
          ))}
        </div>
      </div>

      {/* Size selection */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#8a807a]">
            Select Size {selectedSize && <span className="text-[#1c1713]">({selectedSize})</span>}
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
              disabled={soldOut}
              onClick={() => {
                setSelectedSize(size)
                setSizeError(false)
              }}
              className={`h-10 min-w-12 rounded-full border text-xs font-bold uppercase tracking-[0.1em] transition cursor-pointer flex items-center justify-center px-3 ${
                soldOut
                  ? 'cursor-not-allowed border-[#efe4dc] text-[#c9c0ba] line-through'
                  : selectedSize === size
                    ? 'border-[#1c1713] bg-[#1c1713] text-white shadow-xs'
                    : 'border-[#d9cdc4] bg-[#fffaf7] text-[#1c1713] hover:border-[#b0875a]'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
        {sizeError && (
          <p className="flex items-center gap-1.5 text-xs font-semibold text-[#a65f42]">
            <i className="fa-solid fa-circle-exclamation" />
            Please choose a size before adding to bag.
          </p>
        )}
      </div>

      {/* Quantity Stepper */}
      {!soldOut && (
        <div className="flex items-center gap-3">
          <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#8a807a]">Quantity</p>
          <div className="flex items-center rounded-full border border-[#d9cdc4] bg-[#fffaf7] overflow-hidden">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="h-9 w-9 flex items-center justify-center text-[#1c1713] hover:bg-[#f0e8e0] transition disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer text-sm"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-8 text-center text-sm font-bold text-[#1c1713]">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(product.stock || 10, q + 1))}
              disabled={quantity >= (product.stock || 10)}
              className="h-9 w-9 flex items-center justify-center text-[#1c1713] hover:bg-[#f0e8e0] transition disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer text-sm"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>
      )}

      {/* Action Buttons: Add to Bag + Wishlist + Share */}
      <div className="flex items-center gap-2.5 pt-2">
        <button
          type="button"
          onClick={onAddToBag}
          disabled={soldOut}
          className={`flex-1 rounded-full py-3.5 sm:py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] transition shadow-xs cursor-pointer flex items-center justify-center gap-2 ${
            soldOut
              ? 'cursor-not-allowed bg-[#d9cdc4] text-[#8a807a]'
              : addedFeedback
                ? 'bg-[#5a8a6a] text-white'
                : 'bg-[#1c1713] text-white hover:bg-[#b0875a]'
          }`}
        >
          <i className="fa-solid fa-bag-shopping" />
          <span>{soldOut ? 'Sold out' : addedFeedback ? '✓ Added to Bag' : selectedSize ? 'Add to Bag' : 'Choose Size'}</span>
        </button>

        <WishlistButton
          product={product}
          variant="circle"
          size="lg"
        />

        <button
          type="button"
          onClick={onOpenShare}
          aria-label="Share Product"
          title="Share Product"
          className="h-12 w-12 sm:h-14 sm:w-14 rounded-full border border-[#d9cdc4] bg-white text-[#1c1713] hover:border-[#b0875a] hover:text-[#b0875a] transition flex items-center justify-center text-sm cursor-pointer shrink-0 shadow-2xs"
        >
          <i className="fa-solid fa-share-nodes" />
        </button>
      </div>

      {/* Notify Me — only shown when sold out */}
      {soldOut && (
        <div className="rounded-[16px] border border-[#efe4dc] bg-[#fffaf7] p-4 space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1c1713]">
            <i className="fa-regular fa-bell mr-1.5 text-[#b0875a]" />
            Notify me when available
          </p>
          {notifySubmitted ? (
            <p className="text-xs font-semibold text-[#5a8a6a] flex items-center gap-1.5">
              <i className="fa-solid fa-check-circle" /> You're on the list! We'll email you when it's back.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (notifyEmail.trim()) {
                  setNotifySubmitted(true)
                  addToast({ message: `We'll notify ${notifyEmail} when this is restocked!`, type: 'success' })
                }
              }}
              className="flex gap-2"
            >
              <input
                type="email"
                required
                value={notifyEmail}
                onChange={(e) => setNotifyEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 rounded-full border border-[#d9cdc4] bg-white px-3.5 py-2 text-xs text-[#1c1713] outline-none placeholder:text-[#8a807a] focus:border-[#b0875a]"
              />
              <button
                type="submit"
                className="rounded-full bg-[#1c1713] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#b0875a] transition cursor-pointer"
              >
                Notify Me
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  )
}
