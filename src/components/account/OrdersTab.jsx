import { useState, useMemo, useCallback } from 'react'
import { useOrders } from '../../contexts/OrdersContext'
import { useToast } from '../../contexts/ToastContext'
import OrderDetailsModal from './OrderDetailsModal'
import ReturnRequestModal from './ReturnRequestModal'
import OrderCard from './OrderCard'
import EmptyState from '../ui/EmptyState'

const STATUS_FILTERS = ['All', 'In Transit', 'Delivered', 'Cancelled']

export default function OrdersTab() {
  const { orders, cancelOrder } = useOrders()
  const { addToast } = useToast()
  const [filter, setFilter] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [returnOrder, setReturnOrder] = useState(null)

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchFilter =
        filter === 'All' ||
        (filter === 'In Transit' &&
          ['In Transit', 'Confirmed', 'Packed', 'Out for Delivery'].includes(
            order.status
          )) ||
        order.status === filter

      const matchSearch =
        !searchTerm.trim() ||
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.items?.some((i) =>
          i.title.toLowerCase().includes(searchTerm.toLowerCase())
        )

      return matchFilter && matchSearch
    })
  }, [orders, filter, searchTerm])

  const handleCancelOrder = useCallback(
    (orderId) => {
      cancelOrder(orderId)
      addToast({
        message: `Order ${orderId} has been cancelled. Refund initiated.`,
        type: 'info',
      })
    },
    [cancelOrder, addToast]
  )

  const handleViewDetails = useCallback((order) => {
    setSelectedOrder(order)
  }, [])

  const handleRequestReturn = useCallback((order) => {
    setReturnOrder(order)
  }, [])

  return (
    <div className="space-y-4 sm:space-y-6 w-full min-w-0 max-w-full">
      {/* Header controls: Search & Status Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between w-full min-w-0">
        {/* Status Filters: scrollable row on mobile */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar w-full min-w-0 sm:w-auto sm:flex-wrap">
          {STATUS_FILTERS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.1em] transition cursor-pointer ${
                filter === st
                  ? 'bg-[#1c1713] text-white shadow-xs'
                  : 'border border-[#efe4dc] bg-[#fffaf7] text-[#4d4541] hover:border-[#b0875a]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-60 sm:max-w-xs shrink-0">
          <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[#8a807a]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Order ID or item..."
            className="w-full rounded-full border border-[#d9cdc4] bg-white py-2 pl-9 pr-3 text-xs text-[#1c1713] outline-none placeholder:text-[#8a807a] focus:border-[#b0875a]"
          />
        </div>
      </div>

      {/* Orders List / Empty State */}
      {filteredOrders.length === 0 ? (
        <div className="rounded-[24px] border border-dashed border-[#d9cdc4] bg-[#fffaf7] p-8 sm:p-12">
          <EmptyState
            icon="fa-box-open"
            title="No matching orders found"
            description="Try adjusting your filter or searching for another order number or item."
            action={{ label: 'Explore Collection', href: '/products' }}
            size="md"
          />
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onViewDetails={handleViewDetails}
              onRequestReturn={handleRequestReturn}
              onCancel={handleCancelOrder}
            />
          ))}
        </div>
      )}

      {/* Reusable Modals */}
      <OrderDetailsModal
        order={selectedOrder}
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
      />

      <ReturnRequestModal
        order={returnOrder}
        isOpen={Boolean(returnOrder)}
        onClose={() => setReturnOrder(null)}
      />
    </div>
  )
}
