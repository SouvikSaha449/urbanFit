import { useState } from 'react'
import { useOrders } from '../../contexts/OrdersContext'
import TicketCard from './TicketCard'
import RaiseTicketModal from './RaiseTicketModal'

export default function SupportTicketsTab() {
  const { tickets, createTicket, orders } = useOrders()
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#1c1713]">
            Support &amp; Return Requests
          </h3>
          <p className="text-[11px] sm:text-xs text-[#8a807a]">
            Track the status of your inquiries, sizing exchanges, and customer support tickets.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="w-full sm:w-auto flex items-center justify-center gap-1.5 rounded-full bg-[#1c1713] px-4 py-2.5 sm:py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white hover:bg-[#b0875a] transition shadow-xs"
        >
          <i className="fa-solid fa-plus text-xs" />
          <span>Raise Ticket</span>
        </button>
      </div>

      {tickets.length === 0 ? (
        <div className="rounded-[20px] sm:rounded-[24px] border border-dashed border-[#d9cdc4] bg-[#fffaf7] p-8 sm:p-12 text-center">
          <div className="mx-auto flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#f1e8e2] text-lg sm:text-xl text-[#8a807a]">
            <i className="fa-solid fa-ticket" />
          </div>
          <h3 className="mt-3 sm:mt-4 text-sm sm:text-base font-bold uppercase tracking-[0.12em] text-[#1c1713]">No Open Tickets</h3>
          <p className="mt-1.5 text-xs text-[#8a807a]">You have no active support requests or return inquiries.</p>
        </div>
      ) : (
        <div className="space-y-3 sm:space-y-4">
          {tickets.map((tkt) => (
            <TicketCard key={tkt.id} tkt={tkt} />
          ))}
        </div>
      )}

      <RaiseTicketModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onCreate={createTicket}
        orders={orders}
      />
    </div>
  )
}
