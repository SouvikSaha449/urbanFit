import { useState } from 'react'
import { useToast } from '@/contexts/ToastContext'
import { submitReturnAction } from '@/app/actions/storefront'

export default function ReturnRequestForm({ initialOrderId = '' }) {
  const { addToast } = useToast()
  const [orderId, setOrderId] = useState(initialOrderId)
  const [reason, setReason] = useState('Size too small / large')
  const [returnType, setReturnType] = useState('Exchange Size')
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const res = await submitReturnAction({ orderId, reason, returnType })
    if (!res?.ok) {
      addToast({ message: res?.error || 'Please enter a valid Order ID', type: 'error' })
      return
    }
    setSubmitted(true)
    addToast({
      message: `Return request ${res.requestId} booked for ${res.orderId}. Pickup in 24-48 hrs.`,
      type: 'success'
    })
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto rounded-[28px] border border-[#efe4dc] bg-white p-6 md:p-10 shadow-sm text-center py-8 space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#5a8a6a] text-2xl text-white shadow-lg">
          <i className="fa-solid fa-check" />
        </div>
        <h3 className="text-2xl font-bold uppercase tracking-[0.08em] text-[#1c1713]">
          Pickup Scheduled!
        </h3>
        <p className="text-sm text-[#5d534f] leading-6 max-w-md mx-auto">
          Your {returnType.toLowerCase()} request for order <strong className="text-[#1c1713]">{orderId.toUpperCase()}</strong> has been booked. A courier partner will arrive within 24–48 hours for doorstep pickup.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false)
            setOrderId('')
          }}
          className="mt-4 rounded-full bg-[#1c1713] px-7 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b0875a] transition"
        >
          Done
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto rounded-[28px] border border-[#efe4dc] bg-white p-6 md:p-10 shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">Quick Return Portal</p>
          <h2 className="mt-1 text-xl font-bold uppercase tracking-[0.08em] text-[#1c1713]">
            Initiate a Return or Size Exchange
          </h2>
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1.5">
            Order ID <span className="text-[#b56c51]">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. UF82910412"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value.toUpperCase())}
            className="w-full rounded-lg border border-[#d9cdc4] bg-[#fffaf7] px-3.5 py-3 text-xs font-semibold text-[#1c1713] outline-none focus:border-[#b0875a] focus:bg-white"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1.5">
              Request Type
            </label>
            <select
              value={returnType}
              onChange={(e) => setReturnType(e.target.value)}
              className="w-full rounded-lg border border-[#d9cdc4] bg-[#fffaf7] px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a]"
            >
              <option>Exchange Size</option>
              <option>Exchange Colour</option>
              <option>Full Refund to UPI / Card</option>
              <option>Store Credit (+5% bonus)</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1.5">
              Reason for Return
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full rounded-lg border border-[#d9cdc4] bg-[#fffaf7] px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a]"
            >
              <option>Size too small / tight</option>
              <option>Size too loose / large</option>
              <option>Colour / Shade differs from screen</option>
              <option>Quality / Fabric not as expected</option>
              <option>Defective / Damaged garment</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-full bg-[#1c1713] py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#b0875a] transition mt-2 shadow-sm"
        >
          Confirm Doorstep Pickup
        </button>
      </form>
    </div>
  )
}
