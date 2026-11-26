import { useOrders } from '@/contexts/OrdersContext'

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi NCR', 'Chandigarh', 'Jammu & Kashmir', 'Ladakh'
]

function FormField({ label, name, type = 'text', value, onChange, onRawChange, placeholder, error, colSpan, inputMode, options }) {
  const inputCls = `mt-1.5 w-full rounded-[10px] border bg-white px-3 py-2.5 text-xs font-medium text-[#1c1713] outline-none transition focus:border-[#b0875a] ${
    error ? 'border-[#b56c51]' : 'border-[#d9cdc4]'
  }`

  return (
    <label className={`text-[10px] font-bold uppercase tracking-[0.14em] text-[#4d4541] ${colSpan ? 'sm:col-span-2' : ''}`}>
      {label}
      {options ? (
        <select
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          className={`${inputCls} cursor-pointer`}
        >
          <option value="">{placeholder || 'Select...'}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          inputMode={inputMode}
          value={value}
          onChange={onRawChange ?? ((e) => onChange(name, e.target.value))}
          placeholder={placeholder}
          className={inputCls}
        />
      )}
      {error && <span className="mt-1 block normal-case tracking-normal text-[11px] text-[#b56c51]">{error}</span>}
    </label>
  )
}

export default function ContactStep({ form, errors, updateField: onChange, onContinue }) {
  const { addresses, profile } = useOrders()

  function handleSelectSavedAddress(addr) {
    onChange('name', profile?.name || form.name || 'Souvik Saha')
    onChange('email', profile?.email || form.email || 'souvik@urbanfit.in')
    onChange('phone', profile?.phone || addr.phone || form.phone || '9876543210')
    onChange('address', `${addr.line1}${addr.line2 ? ', ' + addr.line2 : ''}`)
    onChange('city', addr.city)
    onChange('state', addr.state)
    onChange('pincode', addr.pincode)
  }

  return (
    <div className="space-y-6">

      {addresses?.length > 0 && (
        <section className="rounded-[18px] border border-[#efe4dc] bg-[#fffaf7] p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">Express 1-Tap Fill</p>
            <span className="text-[10px] font-semibold text-[#8a807a]">Saved Addresses ({addresses.length})</span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {addresses.map((addr) => (
              <button
                key={addr.id}
                type="button"
                onClick={() => handleSelectSavedAddress(addr)}
                className="text-left rounded-[12px] border border-[#d9cdc4] bg-white p-3 hover:border-[#1c1713] hover:shadow-xs transition cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#1c1713]">
                    {addr.type || 'Home'}
                  </span>
                  {addr.isDefault && (
                    <span className="text-[8.5px] font-extrabold uppercase bg-[#f7eee7] text-[#b0875a] px-1.5 py-0.5 rounded">
                      Default
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs font-semibold text-[#1c1713] truncate">{addr.line1}</p>
                <p className="text-[10px] text-[#8a807a]">{addr.city}, {addr.state} · {addr.pincode}</p>
                <span className="mt-2 inline-block text-[9px] font-bold uppercase tracking-wider text-[#b0875a] group-hover:underline">
                  Use this address →
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="rounded-[20px] border border-[#efe4dc] bg-[#fffaf7] p-5 md:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">01</p>
            <h2 className="mt-0.5 text-lg font-bold uppercase tracking-[0.08em] text-[#1c1713]">Contact Details</h2>
          </div>
          <span className="rounded-full border border-[#efe4dc] bg-white px-3 py-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#8a807a]">
            Verified Customer
          </span>
        </div>
        <div className="grid gap-3.5 sm:grid-cols-2">
          <FormField label="Full Name" name="name" value={form.name} onChange={onChange} placeholder="Full Name" error={errors.name} />
          <FormField label="Email" name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" error={errors.email} />
          <FormField
            label="Mobile Number"
            name="phone"
            colSpan
            inputMode="numeric"
            value={form.phone}
            onRawChange={(e) => onChange('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
            placeholder="10-digit mobile number"
            error={errors.phone}
          />
        </div>
      </section>

      <section className="rounded-[20px] border border-[#efe4dc] bg-[#fffaf7] p-5 md:p-6">
        <div className="mb-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">02</p>
          <h2 className="mt-0.5 text-lg font-bold uppercase tracking-[0.08em] text-[#1c1713]">Delivery Address</h2>
        </div>
        <div className="grid gap-3.5 sm:grid-cols-2">
          <FormField label="Street Address" name="address" colSpan value={form.address} onChange={onChange} placeholder="House / Flat no, Street, Area" error={errors.address} />
          <FormField label="City" name="city" value={form.city} onChange={onChange} placeholder="City" error={errors.city} />
          <FormField label="State" name="state" value={form.state} onChange={onChange} placeholder="Select State" options={INDIAN_STATES} error={errors.state} />
          <FormField
            label="PIN Code"
            name="pincode"
            inputMode="numeric"
            value={form.pincode}
            onRawChange={(e) => onChange('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="6-digit PIN"
            error={errors.pincode}
          />
        </div>
      </section>

      {onContinue && (
        <button
          type="button"
          onClick={onContinue}
          className="md:hidden mt-4 min-h-12 w-full rounded-full bg-[#1c1713] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-md transition hover:bg-[#b0875a] cursor-pointer flex items-center justify-center gap-2"
        >
          <span>Continue to Payment</span>
          <i className="fa-solid fa-arrow-right text-[10px]" />
        </button>
      )}
    </div>
  )
}
