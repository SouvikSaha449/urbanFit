import { useState } from 'react'
import { useToast } from '../../contexts/ToastContext'
import BaseModal from '../ui/BaseModal'
import SegmentedControl from '../ui/SegmentedControl'
import Button from '../ui/Button'
import OrderItemRow from '../ui/OrderItemRow'

const RETURN_REASONS = [
  'Size too small / tight',
  'Size too large / loose',
  'Fabric / Quality not as expected',
  'Defective or damaged item',
  'Different from website pictures',
  'Changed mind / no longer needed',
]

export default function ReturnRequestModal({ order, isOpen, onClose, onSubmitReturn }) {
  const { addToast } = useToast()
  const [selectedItemIds, setSelectedItemIds] = useState([])
  const [returnType, setReturnType] = useState('return')
  const [reason, setReason] = useState(RETURN_REASONS[0])
  const [refundMode, setRefundMode] = useState('coins')
  const [submitted, setSubmitted] = useState(false)
  const [returnRef, setReturnRef] = useState('')

  if (!order) return null

  function toggleItem(id) {
    setSelectedItemIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (selectedItemIds.length === 0) {
      addToast({ message: 'Please select at least one item to return', type: 'error' })
      return
    }

    const refNumber = `RET-${Date.now().toString().slice(-6)}`
    setReturnRef(refNumber)
    setSubmitted(true)

    addToast({
      message: `Return request ${refNumber} initiated successfully!`,
      type: 'success',
    })
    onSubmitReturn?.(order.id, { refNumber, selectedItemIds, returnType, reason })
  }

  function handleClose() {
    setSubmitted(false)
    setSelectedItemIds([])
    onClose()
  }

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={handleClose}
      subtitle="30-Day Hassle-Free Returns"
      title={submitted ? 'Return Request Registered' : 'Doorstep Return & Exchange'}
      maxWidth="max-w-lg"
    >
      {submitted ? (
        <div className="text-center space-y-4 py-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f2f8f4] text-2xl text-[#3b724e]">
            ✓
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#1c1713]">Return Reference: {returnRef}</h3>
            <p className="text-xs text-[#5d534f] mt-1 max-w-sm mx-auto">
              Our courier executive will arrive for pickup within 24–48 hours. Please keep items unused with original tags attached.
            </p>
          </div>
          <Button fullWidth onClick={handleClose}>
            Done
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          {/* 1. Request Type Switch */}
          <SegmentedControl
            fullWidth
            options={[
              { value: 'return', label: 'Doorstep Return', icon: 'fa-rotate-left' },
              { value: 'exchange', label: 'Size Exchange', icon: 'fa-arrow-right-arrow-left' },
            ]}
            value={returnType}
            onChange={setReturnType}
          />

          {/* 2. Item Selector */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-2">
              Select Items to Return / Exchange
            </p>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {order.items?.map((item) => {
                const isSelected = selectedItemIds.includes(item.id || item.cartKey)
                return (
                  <div
                    key={item.id || item.cartKey}
                    onClick={() => toggleItem(item.id || item.cartKey)}
                    className={`flex items-center gap-3 rounded-[14px] border p-2.5 transition cursor-pointer ${
                      isSelected
                        ? 'border-[#1c1713] bg-[#fffaf7]'
                        : 'border-[#efe4dc] hover:border-[#b0875a]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      className="accent-[#1c1713] h-4 w-4 rounded shrink-0 pointer-events-none"
                    />
                    <div className="min-w-0 flex-1">
                      <OrderItemRow item={item} variant="compact" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 3. Reason Selector */}
          <div>
            <label className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] block mb-1.5">
              Reason for Return
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full rounded-[14px] border border-[#efe4dc] bg-white p-3 text-xs font-medium text-[#1c1713] outline-none focus:border-[#1c1713]"
            >
              {RETURN_REASONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Refund Destination */}
          {returnType === 'return' && (
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-2">
                Refund Method
              </p>
              <SegmentedControl
                fullWidth
                options={[
                  { value: 'coins', label: '🪙 Instant Coins (+5% Bonus)', icon: 'fa-bolt' },
                  { value: 'original', label: 'Original Source (3-5d)', icon: 'fa-building-columns' },
                ]}
                value={refundMode}
                onChange={setRefundMode}
              />
            </div>
          )}

          <Button type="submit" fullWidth size="lg">
            Submit Return Request
          </Button>
        </form>
      )}
    </BaseModal>
  )
}
