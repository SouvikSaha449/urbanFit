import Accordion from '@/components/ui/Accordion'
import { useCurrency } from '@/contexts/CurrencyContext'

export default function ProductAccordions({ product }) {
  const { formatPrice } = useCurrency()
  const items = [
    {
      id: 'fabric',
      title: 'Fabric & Craftsmanship',
      icon: 'fa-shirt',
      defaultOpen: true,
      content: (
        <div className="space-y-2.5 text-xs text-[#4d4541]">
          <p className="leading-relaxed">
            Engineered with long-staple organic cotton fibers for a silky hand-feel, structural longevity, and everyday breathability.
          </p>
          <ul className="grid gap-1.5 pt-1">
            {product.features?.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b0875a] shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: 'fit',
      title: 'Size & Model Guide',
      icon: 'fa-ruler',
      content: (
        <div className="space-y-2 text-xs text-[#4d4541]">
          <p>Designed for an effortless drape. Take your usual size for a contemporary relaxed silhouette or size down for a tailored fit.</p>
          <p className="font-semibold text-[#1c1713] pt-1">
            Model dimensions: 5'11" (180 cm) · Chest 38" · Wearing size M
          </p>
        </div>
      ),
    },
    {
      id: 'shipping',
      title: 'Shipping & Easy Returns',
      icon: 'fa-truck-fast',
      content: (
        <div className="space-y-2 text-xs text-[#4d4541]">
          <p>• Complimentary express shipping on orders over {formatPrice(999)}.</p>
          <p>• 30-day doorstep returns with instant refund or size exchange.</p>
          <p>• Cash on Delivery (COD) and digital payments accepted at doorstep.</p>
        </div>
      ),
    },
    {
      id: 'care',
      title: 'Wash & Care Guide',
      icon: 'fa-droplet',
      content: (
        <div className="space-y-1.5 text-xs text-[#4d4541]">
          <p>• Machine wash cold (30°C) on gentle cycle</p>
          <p>• Do not tumble dry · Line dry in shade to preserve color</p>
          <p>• Warm iron inside out if needed</p>
        </div>
      ),
    },
  ]

  return (
    <div className="pt-2">
      <Accordion
        variant="minimal"
        className="rounded-[18px] border border-[#efe4dc] bg-white px-4"
        items={items}
      />
    </div>
  )
}
