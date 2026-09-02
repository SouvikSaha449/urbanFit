import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageShell from '../components/ui/PageShell'
import PageHeaderNav from '../components/ui/PageHeaderNav'
import { useOrders } from '../contexts/OrdersContext'
import OrderTimeline from '../components/tracking/OrderTimeline'
import PackageSummaryCard from '../components/tracking/PackageSummaryCard'
import TrackingSearchBar from '../components/tracking/TrackingSearchBar'

export default function TrackOrderPage() {
  const [searchParams] = useSearchParams()
  const queryId = searchParams.get('id') || ''
  const { orders } = useOrders()
  const [searchId, setSearchId] = useState(queryId)
  const [activeOrder, setActiveOrder] = useState(null)
  const [searched, setSearched] = useState(false)

  useEffect(() => {
    if (queryId) {
      setSearchId(queryId)
      const found = orders.find((o) => o.id.toLowerCase() === queryId.trim().toLowerCase())
      setActiveOrder(found || null)
      setSearched(true)
    } else if (orders.length > 0) {
      setActiveOrder(orders[0])
      setSearchId(orders[0].id)
      setSearched(true)
    }
  }, [queryId, orders])

  function handleSearch(e) {
    e?.preventDefault()
    if (!searchId.trim()) return
    const found = orders.find((o) => o.id.toLowerCase() === searchId.trim().toLowerCase())
    setActiveOrder(found || null)
    setSearched(true)
  }

  return (
    <PageShell py="py-6 sm:py-8 md:py-14">
      {/* Back Button & Breadcrumbs */}
      <PageHeaderNav
        backTo="/profile?tab=orders"
        backLabel="Back to Orders"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Account', href: '/profile' },
          { label: 'Track Package' }
        ]}
      />

      {/* Header */}
      <div className="mb-6 sm:mb-8 text-center max-w-2xl mx-auto">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">Live Shipment Tracker</p>
        <h1 className="mt-1 sm:mt-2 text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#1c1713]">
          Track Your UrbanFit Order
        </h1>
        <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-[#5d534f]">
          Enter your Order ID (starts with <span className="font-bold text-[#1c1713]">UF</span>) to see real-time updates.
        </p>

        <TrackingSearchBar
          searchId={searchId}
          setSearchId={setSearchId}
          onSearch={handleSearch}
        />
      </div>

      {/* Results view */}
      {searched && (
        <div className="max-w-4xl mx-auto">
          {activeOrder ? (
            <div className="space-y-6 sm:space-y-8">
              <OrderTimeline order={activeOrder} />
              <PackageSummaryCard order={activeOrder} />
            </div>
          ) : (
            <div className="rounded-[20px] sm:rounded-[24px] border border-dashed border-[#d9cdc4] bg-[#fffaf7] p-8 sm:p-12 text-center">
              <i className="fa-solid fa-magnifying-glass text-xl sm:text-2xl text-[#8a807a]" />
              <h3 className="mt-3 text-sm sm:text-base font-bold uppercase tracking-[0.12em] text-[#1c1713]">
                Order Not Found
              </h3>
              <p className="mt-2 text-xs text-[#8a807a] max-w-sm mx-auto">
                We couldn&apos;t find an order matching <strong className="text-[#1c1713]">&ldquo;{searchId}&rdquo;</strong>. Please check the Order ID in your email confirmation.
              </p>
              {orders.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchId(orders[0].id)
                    setActiveOrder(orders[0])
                  }}
                  className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#b0875a] hover:underline"
                >
                  Try Sample Order: {orders[0].id}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </PageShell>
  )
}
