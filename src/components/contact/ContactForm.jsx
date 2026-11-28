import { useState } from 'react'
import { useToast } from '@/contexts/ToastContext'
import { submitContactAction } from '@/app/actions/storefront'

export default function ContactForm() {
  const { addToast } = useToast()
  const [form, setForm] = useState({ name: '', email: '', orderId: '', subject: 'Order Inquiry', message: '' })
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const res = await submitContactAction(form)
    if (!res?.ok) {
      addToast({ message: res?.error || 'Please complete all required fields', type: 'error' })
      return
    }
    setSubmitted(true)
    addToast({
      message: `Support request received. Ticket #${res.ticketId}`,
      type: 'success'
    })
  }

  if (submitted) {
    return (
      <div className="rounded-[28px] border border-[#efe4dc] bg-white p-6 md:p-8 shadow-sm py-12 text-center space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#5a8a6a] text-2xl text-white shadow-lg">
          <i className="fa-solid fa-check" />
        </div>
        <h3 className="text-2xl font-bold uppercase tracking-[0.08em] text-[#1c1713]">Message Received</h3>
        <p className="text-sm text-[#5d534f] max-w-md mx-auto leading-6">
          Thank you for contacting UrbanFit. An agent will respond to <strong>{form.email}</strong> within 2–4 business hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false)
            setForm({ name: '', email: '', orderId: '', subject: 'Order Inquiry', message: '' })
          }}
          className="mt-4 rounded-full bg-[#1c1713] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b0875a] transition"
        >
          Send Another Note
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-[28px] border border-[#efe4dc] bg-white p-6 md:p-8 shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <h2 className="text-base font-bold uppercase tracking-[0.12em] text-[#1c1713] mb-4">
          Send Us a Message
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1.5">
              Your Name <span className="text-[#b56c51]">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Ananya Roy"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="w-full rounded-lg border border-[#d9cdc4] bg-[#fffaf7] px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1.5">
              Email Address <span className="text-[#b56c51]">*</span>
            </label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="w-full rounded-lg border border-[#d9cdc4] bg-[#fffaf7] px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a] focus:bg-white"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1.5">
              Order ID <span className="text-[#a99d95] normal-case">(optional)</span>
            </label>
            <input
              type="text"
              placeholder="e.g. UF82910412"
              value={form.orderId}
              onChange={(e) => setForm((p) => ({ ...p, orderId: e.target.value.toUpperCase() }))}
              className="w-full rounded-lg border border-[#d9cdc4] bg-[#fffaf7] px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a] focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1.5">
              Topic
            </label>
            <select
              value={form.subject}
              onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
              className="w-full rounded-lg border border-[#d9cdc4] bg-[#fffaf7] px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a]"
            >
              <option>Order &amp; Delivery Inquiry</option>
              <option>Return / Exchange Request</option>
              <option>Sizing &amp; Fit Assistance</option>
              <option>Payment &amp; Refund Help</option>
              <option>General Feedback</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1.5">
            Message <span className="text-[#b56c51]">*</span>
          </label>
          <textarea
            rows={4}
            required
            placeholder="How can we assist you today?"
            value={form.message}
            onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
            className="w-full rounded-lg border border-[#d9cdc4] bg-[#fffaf7] px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a] focus:bg-white resize-none leading-5"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-[#1c1713] py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#b0875a] transition shadow-sm"
        >
          Send Request
        </button>
      </form>
    </div>
  )
}
