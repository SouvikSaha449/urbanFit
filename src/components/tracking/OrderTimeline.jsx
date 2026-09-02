import DeliveryStepper, { STAGES } from '../ui/DeliveryStepper'
import Badge from '../ui/Badge'

export default function OrderTimeline({ order }) {
  if (!order) return null

  const isCancelled = order.status === 'Cancelled'
  const isDelivered = order.status === 'Delivered'

  return (
    <div className="rounded-[24px] border border-[#efe4dc] bg-white p-6 sm:p-8 shadow-sm">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#efe4dc] pb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-base sm:text-lg font-bold uppercase tracking-[0.1em] text-[#1c1713]">
              Shipment Progress
            </h2>
            <Badge
              variant={isDelivered ? 'success' : isCancelled ? 'error' : 'warning'}
              size="sm"
              dot={!isDelivered && !isCancelled}
            >
              {order.status}
            </Badge>
          </div>
          <p className="mt-1 text-xs text-[#8a807a]">
            Carrier: <span className="font-semibold text-[#1c1713]">BlueDart Express</span> · AWB: <span className="font-mono text-[#1c1713]">BD8923481IN</span>
          </p>
        </div>

        {order.estimatedDelivery && (
          <div className="flex items-center gap-2 rounded-full border border-[#efe4dc] bg-[#fffaf7] px-4 py-2 text-xs font-bold text-[#1c1713] self-start sm:self-auto">
            <i className="fa-solid fa-truck-fast text-[#b0875a]" />
            <span>Est: {order.estimatedDelivery}</span>
          </div>
        )}
      </div>

      {/* Cancelled Alert */}
      {isCancelled ? (
        <div className="my-6 rounded-[18px] border border-[#f5c7be] bg-[#fdf2f0] p-5 text-center">
          <p className="text-xs sm:text-sm font-bold text-[#a65f42]">
            This shipment has been cancelled. If payment was made, a full refund has been initiated to your original payment method.
          </p>
        </div>
      ) : (
        /* Unified Delivery Milestone Stepper */
        <div className="py-6 sm:py-8">
          <DeliveryStepper status={order.status} variant="detailed" />
        </div>
      )}

      {/* Detailed Activity Logs */}
      <div className="mt-4 border-t border-[#efe4dc] pt-6">
        <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-4">
          Tracking Activity
        </h3>

        <div className="space-y-4">
          {STAGES.map((stage) => {
            return (
              <div key={stage.id} className="flex items-start gap-3.5 text-left">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f7eee7] text-[#b0875a] text-[10px] shrink-0 mt-0.5">
                  <i className={`fa-solid ${stage.icon}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-[#1c1713]">{stage.label}</p>
                  <p className="text-[11px] text-[#8a807a] mt-0.5">
                    {order.status === stage.id ? 'In progress · Handed over to courier facility' : 'Completed and logged'}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
