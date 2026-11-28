import { useState } from 'react'
import Image from 'next/image'
import { useToast } from '@/contexts/ToastContext'
import BaseModal from '@/components/ui/BaseModal'

export default function ShareProductModal({ isOpen, onClose, product }) {
  const { addToast } = useToast()
  const [copied, setCopied] = useState(false)

  if (!product) return null

  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
  const shareText = `Check out the ${product.title} on UrbanFit: ₹${product.price}`

  function handleCopy() {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true)
      addToast({
        message: 'Product link copied to clipboard!',
        type: 'success'
      })
      setTimeout(() => setCopied(false), 2000)
    })
  }

  function handleWhatsApp() {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText} - ${shareUrl}`)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  function handleNativeShare() {
    if (navigator.share) {
      navigator.share({
        title: product.title,
        text: shareText,
        url: shareUrl
      }).catch(() => {})
    } else {
      handleCopy()
    }
  }

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Share Product"
      maxWidth="max-w-sm"
    >

      <div className="flex items-center gap-3 rounded-[14px] bg-[#fffaf7] p-3 border border-[#efe4dc]">
        <Image
          src={product.image}
          alt={product.title}
          width={40}
          height={48}
          className="h-12 w-10 rounded-[8px] object-cover bg-[#f5f1ee] shrink-0"
        />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-[#1c1713] truncate">{product.title}</p>
          <p className="text-xs font-extrabold text-[#b0875a]">₹{product.price.toLocaleString('en-IN')}</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
        <button
          type="button"
          onClick={handleWhatsApp}
          className="flex flex-col items-center gap-1.5 rounded-[14px] border border-[#d9cdc4] bg-white p-3 hover:border-[#25D366] hover:bg-[#25D366]/5 transition cursor-pointer"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white">
            <i className="fa-brands fa-whatsapp text-lg" />
          </div>
          <span className="text-[10px] font-bold text-[#1c1713]">WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="flex flex-col items-center gap-1.5 rounded-[14px] border border-[#d9cdc4] bg-white p-3 hover:border-[#1c1713] hover:bg-[#1c1713]/5 transition cursor-pointer"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1c1713] text-white">
            <i className={`fa-solid ${copied ? 'fa-check' : 'fa-link'} text-xs`} />
          </div>
          <span className="text-[10px] font-bold text-[#1c1713]">{copied ? 'Copied!' : 'Copy Link'}</span>
        </button>

        <button
          type="button"
          onClick={handleNativeShare}
          className="flex flex-col items-center gap-1.5 rounded-[14px] border border-[#d9cdc4] bg-white p-3 hover:border-[#b0875a] hover:bg-[#b0875a]/5 transition cursor-pointer"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#b0875a] text-white">
            <i className="fa-solid fa-share-nodes text-xs" />
          </div>
          <span className="text-[10px] font-bold text-[#1c1713]">More</span>
        </button>
      </div>
    </BaseModal>
  )
}
