import Link from 'next/link'
import Image from 'next/image'

const MINI_CARDS = [
  { 
    title: 'Smart workwear',    
    text: 'Polished layers that move from morning to night.',           
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80', 
    link: '/products?category=mens-shirts', 
    imagePosition: 'object-[center_20%]' 
  },
  { 
    title: 'Weekend essentials',
    text: 'Tees, denims and relaxed silhouettes for easy styling.',    
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80', 
    link: '/products?category=womens-dresses', 
    imagePosition: 'object-center' 
  },
  { 
    title: 'Premium basics',    
    text: 'Minimal, breathable and quietly luxurious.',                
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80', 
    link: '/products?category=mens-shirts', 
    imagePosition: 'object-[center_10%]' 
  },
  { 
    title: 'Occasion edit',     
    text: 'Dress sharper for dinners, events and celebrations.',       
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80', 
    link: '/products?category=womens-dresses', 
    imagePosition: 'object-[center_30%]' 
  },
]

export default function FeaturedCollectionSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">

      <div className="mb-7 flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">Featured collection</p>
          <h2 className="mt-2 text-2xl font-bold uppercase tracking-[0.08em] text-[#1c1713] md:text-3xl">Shop the edit</h2>
        </div>
        <Link
          href="/products"
          className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-xs font-bold uppercase tracking-[0.14em] text-[#1c1713] transition-colors hover:text-[#b0875a] md:text-sm"
        >
          Explore collection <span aria-hidden="true" className="text-base leading-none">→</span>
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_0.95fr]">

        <div className="group relative min-h-[440px] overflow-hidden rounded-[26px] bg-[#f2e9e3] md:min-h-[500px] lg:min-h-0">
          <Image
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85"
            alt="Fashion collection featuring premium essentials"
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover object-[center_30%] transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1c1713]/80 via-[#1c1713]/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#eacfb5]">New season</p>
            <h3 className="mt-3 max-w-md text-2xl font-bold uppercase tracking-[0.08em] text-white md:text-3xl">
              Tailored comfort for everyday dressing
            </h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-[#f3eae4]">
              Premium basics, elevated silhouettes and essentials made for Indian city wear.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/products?category=women" className="rounded-full bg-white px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#1c1713]">Women edit</Link>
              <Link href="/products?category=men"   className="rounded-full border border-white/60 px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white">Men edit</Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-1 xl:grid-cols-2">
          {MINI_CARDS.map((item) => (
            <Link key={item.title} href={item.link} className="group relative overflow-hidden rounded-[22px] border border-[#efe4dc] bg-[#fffaf7]">
              <div className="relative h-40 w-full sm:h-48 xl:h-44 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className={`object-cover ${item.imagePosition || 'object-center'} transition duration-500 group-hover:scale-105`}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1713]/75 via-[#1c1713]/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#eacfb5]">Curated</p>
                <h4 className="mt-2 text-base font-bold uppercase tracking-[0.08em] text-white md:text-lg">{item.title}</h4>
                <p className="mt-1 text-[11px] leading-4 text-[#f3eae4]">{item.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
