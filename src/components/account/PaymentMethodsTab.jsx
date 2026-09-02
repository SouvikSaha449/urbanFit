import { useState } from 'react'
import { useOrders } from '../../contexts/OrdersContext'
import PaymentMethodCard from './PaymentMethodCard'
import AddPaymentModal from './AddPaymentModal'

export default function PaymentMethodsTab() {
  const { paymentMethods, addPaymentMethod, deletePaymentMethod, setDefaultPaymentMethod } = useOrders()
  const [showAddModal, setShowAddModal] = useState(false)

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#1c1713]">
            Saved Payment Methods
          </h3>
          <p className="text-[11px] sm:text-xs text-[#8a807a]">
            Manage your saved cards and UPI IDs for fast, 1-click checkout.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="w-full sm:w-auto flex items-center justify-center gap-1.5 rounded-full bg-[#1c1713] px-4 py-2.5 sm:py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white hover:bg-[#b0875a] transition shadow-xs"
        >
          <i className="fa-solid fa-plus text-xs" />
          <span>Add Payment</span>
        </button>
      </div>

      <div className="grid gap-3 sm:gap-4 grid-cols-1 md:grid-cols-2">
        {paymentMethods.map((method) => (
          <PaymentMethodCard
            key={method.id}
            method={method}
            onSetDefault={setDefaultPaymentMethod}
            onDelete={deletePaymentMethod}
          />
        ))}
      </div>

      {/* Security note */}
      <div className="flex items-center gap-3 rounded-[18px] sm:rounded-[20px] bg-[#f7f2ee] p-3.5 sm:p-4 text-[11px] sm:text-xs text-[#5d534f]">
        <i className="fa-solid fa-shield-halved text-sm sm:text-base text-[#b0875a] shrink-0" />
        <span>
          Your payment information is stored using bank-grade 256-bit encryption compliant with RBI tokenization guidelines.
        </span>
      </div>

      <AddPaymentModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={addPaymentMethod}
      />
    </div>
  )
}
