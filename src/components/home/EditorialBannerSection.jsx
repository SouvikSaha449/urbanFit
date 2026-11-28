import Link from 'next/link'
import Image from 'next/image'

export default function EditorialBannerSection() {
  return (
    <section className="bg-[#f7f2ee] py-12 md:py-16">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="relative min-h-[420px] overflow-hidden rounded-[30px]">
          <Image
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80"
            alt="Editorial fashion collection"
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover object-[center_30%]"
          />
        </div>
        <div className="flex flex-col justify-center rounded-[30px] border border-[#efe4dc] bg-white p-6 md:p-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">Wardrobe edit</p>
          <h3 className="mt-3 text-3xl font-bold uppercase tracking-[0.08em] text-[#1c1713]">Built for Indian routines</h3>
          <p className="mt-4 text-base leading-7 text-[#4d4541]">
            Smart layers, breathable fabrics, and polished silhouettes designed for daily life, travel, and special occasions across the seasons.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex w-fit rounded-full bg-[#1c1713] px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#b0875a]"
          >
            Shop the edit
          </Link>
        </div>
      </div>
    </section>
  )
}
