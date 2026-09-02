import { useState } from 'react'
import { useToast } from '../../contexts/ToastContext'
import BaseModal from '../ui/BaseModal'

export default function AddAddressModal({ isOpen, onClose, onAdd }) {
  const { addToast } = useToast()
  const [form, setForm] = useState({
    type: 'Home',
    name: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    isDefault: false
  })

  function handleSaveAddress(e) {
    e.preventDefault()
    if (!form.name || !form.phone || !form.address || !form.city || !form.pincode) {
      addToast({ message: 'Please fill in all required address fields', type: 'error' })
      return
    }

    onAdd(form)
    addToast({ message: 'New address saved successfully', type: 'success' })
    onClose()
    setForm({
      type: 'Home',
      name: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      isDefault: false
    })
  }

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="New Delivery Address"
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSaveAddress} className="space-y-3.5">
        {/* Address Type */}
        <div className="flex gap-2">
          {['Home', 'Office', 'Other'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setForm((p) => ({ ...p, type: t }))}
              className={`flex-1 rounded-lg py-2 text-xs font-bold uppercase tracking-wider border transition cursor-pointer ${
                form.type === t
                  ? 'border-[#1c1713] bg-[#1c1713] text-white'
                  : 'border-[#d9cdc4] bg-[#fffaf7] text-[#4d4541] hover:border-[#b0875a]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            required
            placeholder="Full Name *"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className="rounded-lg border border-[#d9cdc4] bg-white px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a]"
          />
          <input
            type="tel"
            required
            placeholder="Phone Number (10 digits) *"
            value={form.phone}
            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
            className="rounded-lg border border-[#d9cdc4] bg-white px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a]"
          />
        </div>

        <textarea
          required
          rows={2}
          placeholder="Street Address, Building, Landmark *"
          value={form.address}
          onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
          className="w-full rounded-lg border border-[#d9cdc4] bg-white px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a] resize-none"
        />

        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <input
            type="text"
            required
            placeholder="City *"
            value={form.city}
            onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
            className="rounded-lg border border-[#d9cdc4] bg-white px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a]"
          />
          <input
            type="text"
            required
            placeholder="State *"
            value={form.state}
            onChange={(e) => setForm((p) => ({ ...p, state: e.target.value }))}
            className="rounded-lg border border-[#d9cdc4] bg-white px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a]"
          />
          <input
            type="text"
            required
            placeholder="PIN Code *"
            value={form.pincode}
            onChange={(e) => setForm((p) => ({ ...p, pincode: e.target.value }))}
            className="rounded-lg border border-[#d9cdc4] bg-white px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a]"
          />
        </div>

        <label className="flex items-center gap-2 pt-1.5 cursor-pointer">
          <input
            type="checkbox"
            checked={form.isDefault}
            onChange={(e) => setForm((p) => ({ ...p, isDefault: e.target.checked }))}
            className="accent-[#b0875a]"
          />
          <span className="text-xs font-semibold text-[#4d4541]">Set as default shipping address</span>
        </label>

        <button
          type="submit"
          className="w-full rounded-full bg-[#1c1713] py-3 text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-white hover:bg-[#b0875a] transition mt-3 cursor-pointer shadow-md"
        >
          Save Address
        </button>
      </form>
    </BaseModal>
  )
}
