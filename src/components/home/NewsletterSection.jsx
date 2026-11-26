'use client'

import { useState } from 'react'
import { submitNewsletterAction } from '@/app/actions/storefront'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim()) return
    const res = await submitNewsletterAction(email)
    if (res?.ok) {
      setSubscribed(true)
    }
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
      <div className="rounded-[30px] bg-[#f7f2ee] p-6 md:p-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">Stay in the loop</p>
            <h2 className="mt-2 text-3xl font-bold uppercase tracking-[0.08em] text-[#1c1713]">Get first access to deals</h2>
          </div>
          {subscribed ? (
            <div className="rounded-full bg-[#5a8a6a] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white">
              ✓ Thanks for subscribing!
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex w-full max-w-xl flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full rounded-full border border-[#d9cdc4] bg-white px-4 py-3 text-sm text-[#1c1713] outline-none placeholder:text-[#8a807a] focus:border-[#b0875a]"
              />
              <button
                type="submit"
                className="whitespace-nowrap rounded-full bg-[#1c1713] px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#b0875a]"
              >
                Join now
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
