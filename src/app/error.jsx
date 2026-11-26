'use client'

import Link from 'next/link'

export default function Error({ error, reset }) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#fffaf7] px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#efe4dc] bg-white shadow-sm">
        <i className="fa-solid fa-triangle-exclamation text-xl text-[#b56c51]" />
      </div>
      <h1 className="mt-5 text-2xl font-extrabold uppercase tracking-[0.08em] text-[#1c1713]">
        Something went wrong
      </h1>
      <p className="mt-2 max-w-md text-xs sm:text-sm text-[#5d534f]">
        {error?.message || 'An unexpected error occurred while loading this page.'}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-[#1c1713] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#b0875a] cursor-pointer"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-full border border-[#1c1713] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#1c1713] transition hover:bg-[#1c1713] hover:text-white"
        >
          Go Home
        </Link>
      </div>
    </div>
  )
}
