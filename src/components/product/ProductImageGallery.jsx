import { useState } from 'react'
import ProductLightbox from './ProductLightbox'

// ASOS / Myntra / Zara standard:
// Mobile: aspect-[4/5] max-h-[380px] with swipeable hero stage & overlay dots
// Tablet: aspect-[4/5] max-h-[460px] with compact thumbnail strip
// Desktop: Vertical sticky thumbnail rail + full portrait hero
// Includes fullscreen Lightbox mode with zoom, thumbnails, and keyboard navigation.
export default function ProductImageGallery({ images, selectedIndex, onSelect, stock, title }) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const displayImages = images?.length > 0 ? images : []
  const currentImg = displayImages[selectedIndex] || displayImages[0]

  function handlePrev(e) {
    e?.stopPropagation()
    onSelect(selectedIndex === 0 ? displayImages.length - 1 : selectedIndex - 1)
  }

  function handleNext(e) {
    e?.stopPropagation()
    onSelect(selectedIndex === displayImages.length - 1 ? 0 : selectedIndex + 1)
  }

  return (
    <>
      <div className="w-full min-w-0 space-y-3.5 md:sticky md:top-28 lg:sticky lg:top-28">
        {/* Main Hero Stage with Lightbox Trigger */}
        <div
          onClick={() => setLightboxOpen(true)}
          className="group relative overflow-hidden rounded-[16px] sm:rounded-[22px] bg-[#f5f1ee] w-full aspect-[3/4] max-h-[420px] sm:max-h-[500px] md:min-h-[520px] md:max-h-[560px] lg:min-h-[580px] lg:max-h-[620px] shadow-xs select-none cursor-zoom-in"
        >
          <img
            src={currentImg}
            alt={title}
            className="h-full w-full object-cover object-[center_top] transition-transform duration-500 ease-out group-hover:scale-[1.12]"
          />

          {/* Floating Expand / Zoom Icon */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxOpen(true)
            }}
            aria-label="Open Fullscreen Lightbox"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm text-[#1c1713] shadow-md transition hover:bg-white hover:scale-110 active:scale-95 cursor-pointer opacity-80 group-hover:opacity-100"
            title="Expand to Fullscreen"
          >
            <i className="fa-solid fa-expand text-xs" />
          </button>

          {/* Low Stock Badge */}
          {stock > 0 && stock <= 5 && (
            <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-[#a65f42] px-2.5 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-md">
              <i className="fa-solid fa-fire text-[8px] sm:text-[9px]" />
              Only {stock} left
            </div>
          )}

          {/* Prev / Next Navigation Arrows */}
          {displayImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous image"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm text-[#1c1713] shadow-md transition hover:bg-white hover:scale-110 active:scale-95 cursor-pointer"
              >
                <i className="fa-solid fa-chevron-left text-[10px] sm:text-xs" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next image"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm text-[#1c1713] shadow-md transition hover:bg-white hover:scale-110 active:scale-95 cursor-pointer"
              >
                <i className="fa-solid fa-chevron-right text-[10px] sm:text-xs" />
              </button>

              {/* Indicator Dots & Counter for Mobile / Tablet */}
              <div className="absolute inset-x-0 bottom-2.5 flex items-center justify-center gap-1.5 pointer-events-none">
                <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md rounded-full px-2.5 py-1">
                  {displayImages.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        selectedIndex === i ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* 2. Bottom Thumbnails Grid */}
        {displayImages.length > 1 && (
          <div className="grid grid-cols-3 gap-2.5 pt-0.5">
            {displayImages.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSelect(idx)}
                className={`group relative overflow-hidden rounded-[14px] aspect-[4/5] bg-[#f5f1ee] border-2 transition-all cursor-pointer ${
                  selectedIndex === idx
                    ? 'border-[#1c1713] ring-1 ring-[#1c1713] shadow-xs'
                    : 'border-[#efe4dc] opacity-75 hover:opacity-100 hover:border-[#b0875a]'
                }`}
              >
                <img src={img} alt={`${title} angle ${idx + 1}`} className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105" />
                <span className="absolute bottom-1.5 right-1.5 rounded-full bg-black/60 backdrop-blur-xs px-1.5 py-0.5 text-[8px] font-bold text-white uppercase tracking-wider">
                  0{idx + 1}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3. Fullscreen Lightbox Modal */}
      <ProductLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={displayImages}
        selectedIndex={selectedIndex}
        onSelectIndex={onSelect}
        title={title}
      />
    </>
  )
}
