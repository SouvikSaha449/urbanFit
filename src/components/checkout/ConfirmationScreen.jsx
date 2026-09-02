import { Link } from 'react-router-dom'
import PageShell from '../ui/PageShell'
import OrderItemRow from '../ui/OrderItemRow'
import PriceTag from '../ui/PriceTag'
import { downloadOrderInvoice } from '../../utils/invoiceGenerator'

// Enriched confirmation screen with order summary, track CTA, and delivery ETA.
export default function ConfirmationScreen({ form, orderNumber, order, onContinue }) {
  const items = order?.items ?? []
  const total = order?.total ?? 0
  const estimatedDelivery = order?.estimatedDelivery ?? 'Within 5–7 business days'
  const paymentMethod = order?.paymentMethod ?? 'Cash on Delivery'

  return (
    <PageShell maxWidth="max-w-2xl" py="py-12 sm:py-16">
      <div className="flex flex-col items-center text-center">
        {/* Success icon */}
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#b0875a] text-3xl text-white shadow-[0_8px_32px_rgba(176,135,90,0.45)]">
          <i className="fa-solid fa-check" />
        </div>

        <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">Order confirmed</p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold uppercase tracking-[0.1em] text-[#1c1713]">
          Thank you, {form.name?.split(' ')[0] || 'there'}!
        </h1>
        <p className="mt-3 text-sm leading-7 text-[#5d534f] max-w-sm">
          Your UrbanFit order is confirmed and saved to your account.{' '}
          {form.email && (
            <span>A copy has been noted for <strong className="text-[#1c1713]">{form.email}</strong>.</span>
          )}
        </p>

        {/* Order meta strip */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <span className="rounded-full bg-[#f7eee7] px-4 py-1.5 text-xs font-bold text-[#b0875a] tracking-[0.1em]">
            Order {orderNumber}
          </span>
          <span className="rounded-full border border-[#efe4dc] bg-[#fffaf7] px-4 py-1.5 text-xs font-semibold text-[#4d4541]">
            <i className="fa-solid fa-truck-fast mr-1.5 text-[#5a8a6a]" />
            Est. {estimatedDelivery}
          </span>
          <span className="rounded-full border border-[#efe4dc] bg-[#fffaf7] px-4 py-1.5 text-xs font-semibold text-[#4d4541]">
            {paymentMethod}
          </span>
        </div>
      </div>

      {/* Order item summary */}
      {items.length > 0 && (
        <div className="mt-8 rounded-[20px] border border-[#efe4dc] bg-[#fffaf7] p-4 text-left space-y-2.5">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a] mb-3">
            Your Ordered Items ({items.length})
          </p>
          <div className="space-y-2.5">
            {items.map((item, idx) => (
              <OrderItemRow
                key={item.cartKey ?? item.id ?? idx}
                item={item}
                variant="summary"
              />
            ))}
          </div>
          {total > 0 && (
            <div className="flex justify-between items-center px-2 pt-3 border-t border-[#efe4dc]">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#1c1713]">Total Paid</span>
              <PriceTag price={total} size="sm" showBadge={false} />
            </div>
          )}
        </div>
      )}

      {/* CTAs */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          to={`/track-order?id=${orderNumber}`}
          className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-[#1c1713] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#b0875a]"
        >
          <i className="fa-solid fa-location-dot text-[10px]" />
          Track Order
        </Link>
        <button
          type="button"
          onClick={() => downloadOrderInvoice(order || { id: orderNumber, items, total, paymentMethod, customerName: form.name, address: form.address, city: form.city, state: form.state, pinCode: form.pincode })}
          className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-[#d9cdc4] bg-white px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#1c1713] transition hover:border-[#b0875a] hover:text-[#b0875a] cursor-pointer"
        >
          <i className="fa-solid fa-file-invoice text-[11px] text-[#b0875a]" />
          Download Invoice
        </button>
        <button
          type="button"
          onClick={onContinue}
          className="w-full sm:w-auto rounded-full border border-[#1c1713] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#1c1713] transition hover:bg-[#1c1713] hover:text-white cursor-pointer"
        >
          Continue Shopping
        </button>
      </div>

      {/* Delivery address */}
      {form.address && (
        <p className="mt-6 text-center text-[11px] text-[#8a807a]">
          <i className="fa-solid fa-location-dot mr-1.5 text-[#b0875a]" />
          Delivering to: {form.address}, {form.city}, {form.state} – {form.pincode}
        </p>
      )}
    </PageShell>
  )
}
