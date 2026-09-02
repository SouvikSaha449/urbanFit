import { useState } from 'react'
import { useOrders } from '../../contexts/OrdersContext'
import AddressCard from './AddressCard'
import AddAddressModal from './AddAddressModal'

export default function AddressesTab() {
  const { addresses, addAddress, deleteAddress, setDefaultAddress } = useOrders()
  const [showAddModal, setShowAddModal] = useState(false)

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#1c1713]">
            Saved Delivery Addresses
          </h3>
          <p className="text-[11px] sm:text-xs text-[#8a807a]">Manage your shipping locations for faster checkout.</p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="w-full sm:w-auto flex items-center justify-center gap-1.5 rounded-full bg-[#1c1713] px-4 py-2.5 sm:py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white hover:bg-[#b0875a] transition shadow-xs"
        >
          <i className="fa-solid fa-plus text-xs" />
          <span>Add Address</span>
        </button>
      </div>

      <div className="grid gap-3 sm:gap-4 grid-cols-1 md:grid-cols-2">
        {addresses.map((addr) => (
          <AddressCard
            key={addr.id}
            addr={addr}
            onSetDefault={setDefaultAddress}
            onDelete={deleteAddress}
          />
        ))}
      </div>

      <AddAddressModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={addAddress}
      />
    </div>
  )
}
