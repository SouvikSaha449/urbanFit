import { Link } from 'react-router-dom'
import PageShell from '../components/ui/PageShell'
import PageHeaderNav from '../components/ui/PageHeaderNav'

export default function AboutPage() {
  const values = [
    {
      icon: 'fa-feather-pointed',
      title: 'Conscious Fibers',
      desc: 'We prioritize breathable European linen, GOTS-certified organic cotton, and structured blends engineered for Indian climates.'
    },
    {
      icon: 'fa-scissors',
      title: 'Precision Tailoring',
      desc: 'Every pattern undergoes dozens of fit iterations to balance effortless drape with sharp silhouettes that flatter all body shapes.'
    },
    {
      icon: 'fa-recycle',
      title: 'Timeless Wardrobe',
      desc: 'We reject disposable fast-fashion. Our pieces are crafted to be worn season after season without losing form or softness.'
    }
  ]

  return (
    <PageShell py="py-6 sm:py-8 md:py-16">
      {/* Back Button & Breadcrumbs */}
      <PageHeaderNav
        backTo="/"
        backLabel="Back to Home"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Our Story' }
        ]}
      />

      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#b0875a]">The UrbanFit Philosophy</p>
        <h1 className="mt-2 sm:mt-3 text-3xl font-extrabold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#1c1713] sm:text-5xl md:leading-[1.15]">
          Elevated Essentials For Contemporary Routines
        </h1>
        <p className="mt-4 sm:mt-5 text-sm sm:text-base leading-7 sm:leading-8 text-[#5d534f]">
          UrbanFit was founded with a singular conviction: dressing well every day should not mean sacrificing comfort, longevity, or mindful craftsmanship.
        </p>
      </div>

      {/* Editorial Split Hero */}
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] mb-12 sm:mb-16">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] min-h-[340px] sm:min-h-[400px] lg:min-h-[500px]">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80"
            alt="UrbanFit studio design process"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1c1713]/80 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#eacfb5]">Design Studio</p>
            <p className="mt-1 text-base sm:text-lg font-bold">Crafted in Bengaluru · Designed for the World</p>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-[24px] sm:rounded-[30px] border border-[#efe4dc] bg-[#fffaf7] p-6 sm:p-8 md:p-10 space-y-4 sm:space-y-5">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#b0875a]">Our Mission</span>
          <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-[0.08em] text-[#1c1713]">
            Quiet Luxury at Honest Prices
          </h2>
          <p className="text-xs sm:text-sm leading-6 sm:leading-7 text-[#4d4541]">
            By sourcing directly from ethical mills and cutting out intermediary markups, we deliver boutique-grade quality at accessible pricing.
          </p>
          <p className="text-xs sm:text-sm leading-6 sm:leading-7 text-[#4d4541]">
            From early morning boardroom meetings to relaxed weekend getaways, our versatile garments transition effortlessly.
          </p>
          <div className="pt-2">
            <Link
              to="/products"
              className="inline-flex rounded-full bg-[#1c1713] px-6 sm:px-7 py-2.5 sm:py-3 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#b0875a] transition"
            >
              Shop The Collection
            </Link>
          </div>
        </div>
      </div>

      {/* Values Grid */}
      <div className="mb-12 sm:mb-16">
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">Our Standards</p>
          <h2 className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold uppercase tracking-[0.08em] text-[#1c1713]">
            Built On Three Pillars
          </h2>
        </div>

        <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-[20px] sm:rounded-[24px] border border-[#efe4dc] bg-[#fffaf7] p-6 sm:p-8 text-center space-y-3 sm:space-y-4 hover:border-[#b0875a] transition"
            >
              <div className="mx-auto flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#f1e8e2] text-lg sm:text-xl text-[#b0875a]">
                <i className={`fa-solid ${v.icon}`} />
              </div>
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-[0.08em] text-[#1c1713]">{v.title}</h3>
              <p className="text-xs leading-5 sm:leading-6 text-[#5d534f]">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quote Banner */}
      <div className="rounded-[24px] sm:rounded-[30px] bg-[#1c1713] p-6 sm:p-8 md:p-14 text-center text-white">
        <p className="text-lg sm:text-2xl md:text-3xl font-serif italic max-w-3xl mx-auto leading-relaxed text-[#f5f0ea]">
          &ldquo;Fashion passes, style remains. We build the foundation of your daily signature look.&rdquo;
        </p>
        <p className="mt-4 sm:mt-6 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#b0875a]">
          The UrbanFit Collective
        </p>
      </div>
    </PageShell>
  )
}
