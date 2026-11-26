'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useToast } from '@/contexts/ToastContext'

const TRUST_PILLARS = [
  { icon: 'fa-truck-fast', title: 'Free Express Shipping', desc: 'On orders over ₹999' },
  { icon: 'fa-rotate-left', title: '30-Day Easy Returns', desc: 'Doorstep pickup & exchange' },
  { icon: 'fa-shield-halved', title: '100% Secure Payments', desc: 'UPI & tokenized cards' },
  { icon: 'fa-leaf', title: 'Sustainable Fabrics', desc: 'GOTS organic cotton & linen' },
]

const FOOTER_COLUMNS = [
  {
    title: 'Shop Collections',
    links: [
      { label: "Women's Collection", href: '/products?group=women' },
      { label: "Men's Collection", href: '/products?group=men' },
      { label: 'New Arrivals', href: '/products' },
      { label: 'Private Sale Edit', href: '/products?discount=true' },
    ],
  },
  {
    title: 'Customer Care',
    links: [
      { label: 'Track Order', href: '/track-order' },
      { label: 'Returns & Exchange', href: '/returns' },
      { label: 'Frequently Asked Questions', href: '/faq' },
      { label: 'Contact Concierge', href: '/contact' },
    ],
  },
  {
    title: 'Member Account',
    links: [
      { label: 'Sign In / Register', href: '/login' },
      { label: 'My Account & Orders', href: '/profile' },
      { label: 'Our Story & Philosophy', href: '/about' },
      { label: 'Privacy Policy & Terms', href: '/legal' },
    ],
  },
]

const SOCIAL_LINKS = [
  { icon: 'fa-instagram', href: 'https://instagram.com', label: 'Instagram' },
  { icon: 'fa-whatsapp', href: 'https://whatsapp.com', label: 'WhatsApp' },
  { icon: 'fa-pinterest', href: 'https://pinterest.com', label: 'Pinterest' },
  { icon: 'fa-youtube', href: 'https://youtube.com', label: 'YouTube' },
]

export default function Footer() {
  const { addToast } = useToast()
  const [email, setEmail] = useState('')

  function handleSubscribe(e) {
    e.preventDefault()
    if (!email.trim() || !email.includes('@')) {
      addToast({ message: 'Please enter a valid email address', type: 'error' })
      return
    }
    addToast({
      message: 'Welcome to the UrbanFit Privilege Club! Use code WELCOME10 for 10% off.',
      type: 'success',
    })
    setEmail('')
  }

  return (
    <footer className="mt-16 sm:mt-24 border-t border-[#342a24] bg-[#14100d] text-[#f5f0ea] w-full min-w-0">

      <div className="border-b border-[#241c17] bg-[#181310] py-5 sm:py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-4 lg:gap-6">
            {TRUST_PILLARS.map((p, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#241c17] text-[#b0875a] shrink-0 text-sm">
                  <i className={`fa-solid ${p.icon}`} />
                </span>
                <div className="min-w-0 text-left">
                  <p className="font-bold text-xs text-[#f5f0ea] truncate">{p.title}</p>
                  <p className="text-[10px] sm:text-[11px] text-[#8a807a] truncate">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-12 items-start text-left">

          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-baseline gap-0 no-underline">
              <span className="font-sans text-xl font-extrabold tracking-[0.12em] text-white uppercase">
                URBAN FIT
              </span>
              <span className="font-sans text-2xl font-extrabold text-[#b0875a]">.</span>
            </Link>

            <p className="text-xs text-[#8a807a] leading-relaxed max-w-sm">
              Elevated essentials crafted with architectural precision and timeless European textiles. Designed for modern living.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2 pt-2 max-w-sm">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#b0875a]">
                Join the Privilege Club
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 rounded-full border border-[#342a24] bg-[#1c1713] px-4 py-2.5 text-xs text-white outline-none placeholder:text-[#8a807a] focus:border-[#b0875a]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#b0875a] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-[#1c1713] transition cursor-pointer"
                >
                  Join
                </button>
              </div>
            </form>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">
                {col.title}
              </p>
              <ul className="space-y-2 text-xs">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[#a99d95] hover:text-white transition duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-[#241c17] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8a807a]">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <p>© {new Date().getFullYear()} UrbanFit Ltd. All rights reserved.</p>
            <Link
              href="/flow-checker"
              className="text-[#a99d95] hover:text-[#b0875a] transition flex items-center gap-1.5 font-semibold"
            >
              <i className="fa-solid fa-list-check text-[10px] text-[#b0875a]" />
              <span>QA Flow Checker</span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="h-8 w-8 rounded-full border border-[#342a24] flex items-center justify-center text-[#8a807a] hover:border-[#b0875a] hover:text-white transition"
              >
                <i className={`fa-brands ${s.icon} text-xs`} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
