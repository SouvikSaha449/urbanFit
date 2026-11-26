'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function NotFoundPage() {
  const pathname = usePathname()

  return (

    <div className="flex min-h-screen flex-col items-center justify-center bg-[#fffaf7] px-6 text-center">

      <p
        className="select-none text-[120px] font-extrabold leading-none tracking-[-0.04em] text-[#efe4dc] sm:text-[160px]"
        aria-hidden="true"
      >
        404
      </p>

      <div className="mt-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#efe4dc] bg-white shadow-sm">
        <i className="fa-solid fa-compass-drafting text-xl text-[#b0875a]" />
      </div>

      <h1 className="mt-5 text-2xl font-extrabold uppercase tracking-[0.08em] text-[#1c1713] sm:text-3xl">
        Page Not Found
      </h1>

      <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5d534f]">
        The page{' '}
        <code className="rounded bg-[#f1e8e2] px-1.5 py-0.5 font-mono text-xs text-[#a65f42]">
          {pathname}
        </code>{' '}
        doesn't exist or may have been moved. Let's get you back on track.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#1c1713] px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#b0875a]"
        >
          Go Home
        </Link>
        <Link
          href="/products"
          className="rounded-full border border-[#1c1713] px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#1c1713] transition hover:bg-[#1c1713] hover:text-white"
        >
          Shop Collection
        </Link>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        {[
          { label: 'Men', to: '/products?group=men' },
          { label: 'Women', to: '/products?group=women' },
          { label: 'Wishlist', to: '/wishlist' },
          { label: 'Track Order', to: '/track-order' },
          { label: 'Help', to: '/faq' },
        ].map(({ label, to }) => (
          <Link
            key={to}
            href={to}
            className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8a807a] transition hover:text-[#1c1713]"
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  )
}
