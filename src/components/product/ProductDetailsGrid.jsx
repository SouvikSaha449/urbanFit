import { useState } from 'react'

export default function ProductDetailsGrid({ product }) {
  const [activeTab, setActiveTab] = useState('fabric')

  const shippingItems = [
    { icon: 'fa-truck-fast', title: 'Free shipping on orders over ₹999', sub: 'Standard doorstep delivery in 2–4 business days' },
    { icon: 'fa-rotate-left', title: '30-day hassle-free returns', sub: 'Instant doorstep pickup with zero return charges' },
    { icon: 'fa-money-bill-wave', title: 'Cash on delivery available', sub: 'Pay with cash, UPI or card at your doorstep' },
  ]

  const careGuide = [
    { icon: 'fa-droplet', label: 'Machine wash delicate at 30°C' },
    { icon: 'fa-ban', label: 'Do not bleach or tumble dry' },
    { icon: 'fa-shirt', label: 'Iron at medium temperature (150°C)' },
    { icon: 'fa-wind', label: 'Line dry in shade to preserve color vibrancy' }
  ]

  return (
    <section className="mt-12 sm:mt-16 max-w-6xl mx-auto">
      <div className="rounded-[22px] border border-[#efe4dc] bg-[#fffaf7] p-6 sm:p-8 lg:p-10 shadow-2xs">
        {/* Editorial Specs Navigation */}
        <div className="flex flex-wrap gap-2 border-b border-[#efe4dc] pb-4">
          <button
            type="button"
            onClick={() => setActiveTab('fabric')}
            className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition cursor-pointer ${
              activeTab === 'fabric'
                ? 'bg-[#1c1713] text-white shadow-xs'
                : 'bg-white text-[#8a807a] border border-[#efe4dc] hover:text-[#1c1713]'
            }`}
          >
            Fabric &amp; Craftsmanship
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('care')}
            className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition cursor-pointer ${
              activeTab === 'care'
                ? 'bg-[#1c1713] text-white shadow-xs'
                : 'bg-white text-[#8a807a] border border-[#efe4dc] hover:text-[#1c1713]'
            }`}
          >
            Wash &amp; Care Guide
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('delivery')}
            className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition cursor-pointer ${
              activeTab === 'delivery'
                ? 'bg-[#1c1713] text-white shadow-xs'
                : 'bg-white text-[#8a807a] border border-[#efe4dc] hover:text-[#1c1713]'
            }`}
          >
            Shipping &amp; Returns
          </button>
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === 'fabric' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-bold uppercase tracking-[0.08em] text-[#1c1713]">
                Premium Material &amp; Silhouette
              </h3>
              <p className="text-xs sm:text-sm text-[#4d4541] leading-relaxed max-w-3xl">
                Each UrbanFit piece is crafted with meticulous attention to weave density and seam finish. Designed for natural drape, breathability, and enduring comfort through every season.
              </p>
              <ul className="grid gap-2.5 sm:grid-cols-2 pt-2">
                {product.features?.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-xs font-medium text-[#1c1713] rounded-[10px] bg-white p-3 border border-[#efe4dc]">
                    <span className="h-2 w-2 rounded-full bg-[#b0875a] shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'care' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-bold uppercase tracking-[0.08em] text-[#1c1713]">
                Garment Care Instructions
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {careGuide.map(({ icon, label }) => (
                  <div key={label} className="flex items-center gap-3 rounded-[12px] bg-white p-3.5 border border-[#efe4dc]">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f7eee7] text-[#b0875a] shrink-0">
                      <i className={`fa-solid ${icon} text-xs`} />
                    </span>
                    <span className="text-xs font-medium text-[#1c1713]">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'delivery' && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="text-lg font-bold uppercase tracking-[0.08em] text-[#1c1713]">
                Complimentary Shipping &amp; 30-Day Doorstep Returns
              </h3>
              <div className="grid gap-3 sm:grid-cols-3">
                {shippingItems.map(({ icon, title, sub }) => (
                  <div key={title} className="rounded-[14px] bg-white p-4 border border-[#efe4dc]">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f7eee7] text-[#b0875a]">
                      <i className={`fa-solid ${icon} text-sm`} />
                    </span>
                    <p className="mt-3 text-xs font-bold text-[#1c1713]">{title}</p>
                    <p className="mt-1 text-[11px] text-[#8a807a] leading-relaxed">{sub}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
