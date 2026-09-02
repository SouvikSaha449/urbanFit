import { memo } from 'react'
import { Link } from 'react-router-dom'
import OrderItemRow from '../ui/OrderItemRow'
import PriceTag from '../ui/PriceTag'
import Badge from '../ui/Badge'
import DeliveryStepper from '../ui/DeliveryStepper'
import { downloadOrderInvoice } from '../../utils/invoiceGenerator'

/**
 * OrderCard — Clean, Isolated Order History Card Component
 */
const OrderCard = memo(function OrderCard({
  order,
  onViewDetails,
  onRequestReturn,
  onCancel,
}) {
  const isInTransit = ['Confirmed', 'Packed', 'In Transit', 'Out for Delivery'].includes(order.status)
  const isDelivered = order.status === 'Delivered'
  const isCancelled = order.status === 'Cancelled'

  const statusVariant = isDelivered
    ? 'success'
    : isCancelled
      ? 'error'
      : 'warning'

  return (
    <article className="rounded-[24px] border border-[#efe4dc] bg-white p-4 sm:p-6 shadow-2xs space-y-4">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#efe4dc] pb-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-[#f7eee7] text-[#b0875a] flex items-center justify-center font-bold text-sm shrink-0">
            <i className="fa-solid fa-box" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs sm:text-sm font-bold text-[#1c1713]">
                Order #{order.id}
              </h3>
              <Badge variant={statusVariant} size="xs" dot={isInTransit}>
                {order.status}
              </Badge>
            </div>
            <p className="text-[10px] text-[#8a807a] mt-0.5">
              Placed on {order.createdAt ? new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Recent'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <PriceTag price={order.total} size="sm" showBadge={false} />
          <button
            type="button"
            onClick={() => downloadOrderInvoice(order)}
            title="Download Tax Invoice"
            className="flex items-center gap-1.5 rounded-full border border-[#d9cdc4] bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#1c1713] hover:border-[#b0875a] hover:text-[#b0875a] transition cursor-pointer"
          >
            <i className="fa-solid fa-download text-[9px] text-[#b0875a]" />
            Invoice
          </button>
          <button
            type="button"
            onClick={() => onViewDetails(order)}
            className="rounded-full border border-[#d9cdc4] bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#1c1713] hover:border-[#b0875a] hover:text-[#b0875a] transition cursor-pointer"
          >
            Details
          </button>
        </div>
      </div>

      {/* Order Item Rows */}
      <div className="space-y-2">
        {order.items?.map((item, idx) => (
          <OrderItemRow
            key={item.cartKey ?? item.id ?? idx}
            item={item}
            variant="summary"
          />
        ))}
      </div>

      {/* Mini Inline Delivery Stepper for Active Orders */}
      {isInTransit && (
        <div className="border-t border-[#efe4dc] pt-2">
          <DeliveryStepper status={order.status} variant="compact" />
        </div>
      )}

      {/* Footer Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#efe4dc] pt-3">
        <div className="text-[11px] text-[#8a807a]">
          Payment: <span className="font-semibold text-[#1c1713]">{order.paymentMethod || 'Prepaid'}</span>
        </div>

        <div className="flex items-center gap-2">
          {isInTransit && (
            <Link
              to={`/track-order?id=${order.id}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1c1713] px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#b0875a] transition"
            >
              <i className="fa-solid fa-location-dot text-[9px]" />
              Live Track
            </Link>
          )}

          {isDelivered && (
            <button
              type="button"
              onClick={() => onRequestReturn(order)}
              className="rounded-full border border-[#d9cdc4] bg-white px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#1c1713] hover:border-[#a65f42] hover:text-[#a65f42] transition cursor-pointer"
            >
              Return / Exchange
            </button>
          )}

          {order.status === 'Confirmed' && onCancel && (
            <button
              type="button"
              onClick={() => onCancel(order.id)}
              className="text-[10px] font-bold uppercase tracking-wider text-[#a65f42] hover:underline cursor-pointer px-2"
            >
              Cancel Order
            </button>
          )}
        </div>
      </div>
    </article>
  )
})

export default OrderCard
