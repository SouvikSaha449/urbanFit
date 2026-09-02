const TESTIMONIALS = [
  {
    quote: 'The fit feels premium and the quality is exactly what I wanted for daily wear.',
    author: 'Ananya R.'
  },
  {
    quote: 'Everything feels elevated and easy to style. It looks like a proper boutique brand.',
    author: 'Vikram S.'
  },
  {
    quote: 'Fast delivery, clean design, and the fabrics feel far more expensive than the price.',
    author: 'Mihika P.'
  }
]

export default function TestimonialsSection() {
  return (
    <section className="bg-[#1c1713] py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex items-end justify-between gap-4 text-[#f5f0ea]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">Customer love</p>
            <h2 className="mt-2 text-3xl font-bold uppercase tracking-[0.08em]">Loved by shoppers</h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote key={item.author} className="rounded-[24px] border border-[#3d322b] bg-[#241d1a] p-6 text-[#f5f0ea]">
              <div className="mb-4 text-[#b0875a] text-xl">★★★★★</div>
              <p className="text-base leading-7 text-[#f0e7e3]">“{item.quote}”</p>
              <footer className="mt-5 text-sm font-semibold uppercase tracking-[0.12em] text-[#d9c7b8]">{item.author}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
