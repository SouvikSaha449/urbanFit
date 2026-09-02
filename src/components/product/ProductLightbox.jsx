import { useEffect, useRef, useState, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { useScrollLock } from '../../utils/scrollLock'

export default function ProductLightbox({
  isOpen,
  onClose,
  images = [],
  selectedIndex = 0,
  onSelectIndex,
  title = 'Product Image',
}) {
  useScrollLock(isOpen)
  const [zoomLevel, setZoomLevel] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const dragStartRef = useRef({ x: 0, y: 0, startOffsetX: 0, startOffsetY: 0 })

  // Reset zoom on slide change
  useEffect(() => {
    setZoomLevel(1)
    setOffset({ x: 0, y: 0 })
  }, [selectedIndex])

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') {
        onSelectIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, images.length, onClose, onSelectIndex])

  const toggleZoom = useCallback(() => {
    setZoomLevel((prev) => {
      if (prev > 1) {
        setOffset({ x: 0, y: 0 })
        return 1
      }
      return 2
    })
  }, [])

  const handleMouseDown = (e) => {
    if (zoomLevel <= 1) return
    setIsDragging(true)
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startOffsetX: offset.x,
      startOffsetY: offset.y,
    }
  }

  const handleMouseMove = (e) => {
    if (!isDragging || zoomLevel <= 1) return
    const dx = e.clientX - dragStartRef.current.x
    const dy = e.clientY - dragStartRef.current.y
    setOffset({
      x: dragStartRef.current.startOffsetX + dx,
      y: dragStartRef.current.startOffsetY + dy,
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  if (!isOpen || images.length === 0) return null

  const currentImage = images[selectedIndex] || images[0]

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex flex-col bg-black/95 text-white backdrop-blur-md animate-in fade-in duration-200"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      {/* Top Controls Bar */}
      <div className="flex h-16 items-center justify-between px-6 border-b border-white/10 shrink-0">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#d4af37]">{title}</p>
          <p className="text-[10px] text-white/60">
            {selectedIndex + 1} of {images.length}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleZoom}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition cursor-pointer"
            title={zoomLevel > 1 ? 'Reset Zoom' : 'Zoom In'}
          >
            <i className={`fa-solid ${zoomLevel > 1 ? 'fa-magnifying-glass-minus' : 'fa-magnifying-glass-plus'} text-xs`} />
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition cursor-pointer"
            title="Close (Esc)"
          >
            <i className="fa-solid fa-xmark text-sm" />
          </button>
        </div>
      </div>

      {/* Main Canvas */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden p-4">
        {/* Previous Button */}
        {images.length > 1 && (
          <button
            type="button"
            onClick={() =>
              onSelectIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
            }
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/80 transition cursor-pointer"
          >
            <i className="fa-solid fa-chevron-left text-sm" />
          </button>
        )}

        {/* Current Image with Pan & Zoom */}
        <div
          className={`relative max-h-full max-w-full transition-transform ${
            isDragging ? 'cursor-grabbing duration-0' : zoomLevel > 1 ? 'cursor-grab duration-200' : 'cursor-zoom-in duration-200'
          }`}
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoomLevel})`,
          }}
          onMouseDown={handleMouseDown}
          onClick={zoomLevel === 1 ? toggleZoom : undefined}
        >
          <img
            src={currentImage}
            alt={title}
            className="max-h-[75vh] max-w-[85vw] object-contain select-none rounded-[12px]"
            draggable={false}
          />
        </div>

        {/* Next Button */}
        {images.length > 1 && (
          <button
            type="button"
            onClick={() =>
              onSelectIndex((prev) =>
                prev === images.length - 1 ? 0 : prev + 1
              )
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/80 transition cursor-pointer"
          >
            <i className="fa-solid fa-chevron-right text-sm" />
          </button>
        )}
      </div>

      {/* Bottom Thumbnail Strip */}
      {images.length > 1 && (
        <div className="flex h-20 items-center justify-center gap-3 border-t border-white/10 px-6 shrink-0 overflow-x-auto">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectIndex(idx)}
              className={`h-12 w-12 overflow-hidden rounded-[8px] border-2 transition shrink-0 cursor-pointer ${
                selectedIndex === idx
                  ? 'border-[#d4af37] scale-105 shadow-md'
                  : 'border-white/20 opacity-50 hover:opacity-100'
              }`}
            >
              <img src={img} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>,
    document.body
  )
}
