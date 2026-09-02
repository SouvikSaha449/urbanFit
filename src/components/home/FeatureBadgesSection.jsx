const FEATURES = [
  { title: 'Free delivery',   text: 'On all orders above ₹999 across India' },
  { title: 'Cash on delivery',text: 'Easy ordering with trusted checkout' },
  { title: 'Easy returns',    text: '30-day hassle-free exchanges' },
  { title: 'Premium fabrics', text: 'Comfort-first styles for daily wear' },
]

// 4-column trust/feature badges row
export default function FeatureBadgesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ title, text }) => (
          <div key={title} className="rounded-[22px] border border-[#efe4dc] bg-[#fffaf7] p-5 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8a807a]">UrbanFit</p>
            <h3 className="mt-3 text-lg font-bold uppercase tracking-[0.08em] text-[#1c1713]">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-[#4d4541]">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
