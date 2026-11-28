import { useState } from 'react'
import { useToast } from '@/contexts/ToastContext'
import BaseModal from '@/components/ui/BaseModal'

export default function RaiseTicketModal({ isOpen, onClose, onCreate, orders = [] }) {
  const { addToast } = useToast()
  const [form, setForm] = useState({ orderId: '', subject: '', message: '' })

  function handleCreateTicket(e) {
    e.preventDefault()
    if (!form.subject) {
      addToast({ message: 'Please describe the issue topic', type: 'error' })
      return
    }

    const tkt = onCreate({
      orderId: form.orderId || 'General Inquiry',
      subject: form.subject
    })

    addToast({
      message: `Support ticket ${tkt.id} created! Concierge assigned.`,
      type: 'success'
    })
    onClose()
    setForm({ orderId: '', subject: '', message: '' })
  }

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Raise Support Ticket"
      maxWidth="max-w-md"
    >
      <form onSubmit={handleCreateTicket} className="space-y-3.5 text-xs">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1">
            Associated Order (optional)
          </label>
          <select
            value={form.orderId}
            onChange={(e) => setForm((p) => ({ ...p, orderId: e.target.value }))}
            className="w-full rounded-lg border border-[#d9cdc4] bg-white px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a]"
          >
            <option value="">General inquiry (no specific order)</option>
            {orders.map((o) => (
              <option key={o.id} value={o.id}>
                {o.id} — {o.date} (₹{o.total})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1">
            Issue Topic / Subject *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Size exchange inquiry, delivery delay"
            value={form.subject}
            onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
            className="w-full rounded-lg border border-[#d9cdc4] bg-white px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a]"
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1">
            Detailed Description (optional)
          </label>
          <textarea
            rows={3}
            placeholder="Provide any additional details so our team can assist swiftly..."
            value={form.message}
            onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
            className="w-full rounded-lg border border-[#d9cdc4] bg-white px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a] resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-[#1c1713] py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b0875a] transition mt-2 cursor-pointer shadow-md"
        >
          Submit Ticket
        </button>
      </form>
    </BaseModal>
  )
}
