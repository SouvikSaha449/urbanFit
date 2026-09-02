// Step 2: Payment method picker + Back button
const METHODS = [
  ['cod',  'fa-money-bill-wave', 'Cash on delivery', 'Pay at your door'],
  ['upi',  'fa-mobile-screen',   'UPI',               'Fast and secure'],
  ['card', 'fa-credit-card',     'Card',              'Credit or debit'],
]

export default function PaymentStep({ form, updateField, onBack, onPlace }) {
  const value = form?.payment ?? 'cod'
  function onChange(id) { updateField('payment', id) }
  return (
    <section className="rounded-2xl border border-[#efe4dc] bg-[#fffaf7] p-5 md:p-7">
      <div className="mb-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">03</p>
        <h2 className="mt-1 text-xl font-bold uppercase tracking-[0.1em] text-[#1c1713]">Payment method</h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {METHODS.map(([id, icon, label, description]) => (
          <label
            key={id}
            className={`cursor-pointer rounded-[14px] border p-4 transition ${
              value === id ? 'border-[#b0875a] bg-[#f7eee7]' : 'border-[#d9cdc4] bg-white hover:border-[#b0875a]/50'
            }`}
          >
            <input type="radio" name="payment" value={id} checked={value === id} onChange={() => onChange(id)} className="sr-only" />
            <i className={`fa-solid ${icon} text-base text-[#b0875a]`} />
            <span className="mt-2 block text-xs font-bold uppercase tracking-[0.12em] text-[#1c1713]">{label}</span>
            <span className="mt-1 block text-[11px] leading-5 text-[#8a807a]">{description}</span>
          </label>
        ))}
      </div>

      <button
        type="button"
        onClick={onBack}
        className="mt-6 min-h-12 w-full rounded-full border border-[#d9cdc4] bg-white px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] text-[#1c1713]"
      >
        ← Back
      </button>

      {/* Mobile-only Place Order CTA — on md+ the sidebar panel has this button */}
      {onPlace && (
        <button
          type="button"
          onClick={onPlace}
          className="md:hidden mt-3 min-h-12 w-full rounded-full bg-[#1c1713] px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white shadow-md transition hover:bg-[#b0875a] flex items-center justify-center gap-2"
        >
          <i className="fa-solid fa-lock text-[10px]" />
          <span>Place Order</span>
        </button>
      )}
    </section>
  )
}
