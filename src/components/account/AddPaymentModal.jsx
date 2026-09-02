import { useState } from 'react'
import { useToast } from '../../contexts/ToastContext'
import BaseModal from '../ui/BaseModal'
import SegmentedControl from '../ui/SegmentedControl'
import FormInput from '../ui/FormInput'
import Button from '../ui/Button'

export default function AddPaymentModal({ isOpen, onClose, onAdd }) {
  const { addToast } = useToast()
  const [methodType, setMethodType] = useState('Card')

  const [cardForm, setCardForm] = useState({
    provider: 'Visa',
    holderName: '',
    cardNumber: '',
    expiry: '',
    isDefault: false,
  })

  const [upiForm, setUpiForm] = useState({
    provider: 'Google Pay',
    upiId: '',
    isDefault: false,
  })

  function handleSaveCard(e) {
    e.preventDefault()
    if (!cardForm.holderName || !cardForm.cardNumber || !cardForm.expiry) {
      addToast({ message: 'Please complete all card details', type: 'error' })
      return
    }
    const cleanNumber = cardForm.cardNumber.replace(/\D/g, '')
    const last4 = cleanNumber.slice(-4) || '1234'

    onAdd({
      type: 'Card',
      provider: cardForm.provider,
      holderName: cardForm.holderName,
      last4,
      expiry: cardForm.expiry,
      isDefault: cardForm.isDefault,
    })

    addToast({ message: `Card ending in ${last4} saved securely`, type: 'success' })
    onClose()
    setCardForm({ provider: 'Visa', holderName: '', cardNumber: '', expiry: '', isDefault: false })
  }

  function handleSaveUpi(e) {
    e.preventDefault()
    if (!upiForm.upiId.includes('@')) {
      addToast({ message: 'Please enter a valid UPI ID (e.g. name@okhdfcbank)', type: 'error' })
      return
    }

    onAdd({
      type: 'UPI',
      provider: upiForm.provider,
      upiId: upiForm.upiId,
      isDefault: upiForm.isDefault,
    })

    addToast({ message: `UPI ID ${upiForm.upiId} saved`, type: 'success' })
    onClose()
    setUpiForm({ provider: 'Google Pay', upiId: '', isDefault: false })
  }

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      subtitle="PCI-DSS Compliant Vault"
      title="Add Payment Method"
      maxWidth="max-w-md"
    >
      <div className="space-y-5">
        {/* Payment Method Switcher */}
        <SegmentedControl
          fullWidth
          options={[
            { value: 'Card', label: 'Credit / Debit Card', icon: 'fa-credit-card' },
            { value: 'UPI', label: 'Instant UPI ID', icon: 'fa-mobile-screen' },
          ]}
          value={methodType}
          onChange={setMethodType}
        />

        {/* Card Form */}
        {methodType === 'Card' && (
          <form onSubmit={handleSaveCard} className="space-y-4">
            <FormInput
              label="Cardholder Name"
              name="holderName"
              placeholder="Full name as printed on card"
              value={cardForm.holderName}
              onChange={(e) => setCardForm({ ...cardForm, holderName: e.target.value })}
              required
            />

            <FormInput
              label="Card Number"
              name="cardNumber"
              placeholder="1234 5678 9012 3456"
              prefixIcon="fa-credit-card"
              value={cardForm.cardNumber}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '').replace(/(\d{4})/g, '$1 ').trim()
                setCardForm({ ...cardForm, cardNumber: val })
              }}
              required
            />

            <div className="grid grid-cols-2 gap-3">
              <FormInput
                label="Expiry (MM/YY)"
                name="expiry"
                placeholder="MM/YY"
                prefixIcon="fa-calendar"
                value={cardForm.expiry}
                onChange={(e) => setCardForm({ ...cardForm, expiry: e.target.value })}
                required
              />
              <FormInput
                label="CVV (Optional)"
                name="cvv"
                type="password"
                maxLength={4}
                placeholder="123"
                prefixIcon="fa-lock"
                value=""
                onChange={() => {}}
                helperText="Never saved"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-[#5d534f] cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={cardForm.isDefault}
                onChange={(e) => setCardForm({ ...cardForm, isDefault: e.target.checked })}
                className="accent-[#1c1713] h-4 w-4 rounded"
              />
              <span>Set as default payment method</span>
            </label>

            <Button type="submit" fullWidth size="lg">
              Save Card Securely
            </Button>
          </form>
        )}

        {/* UPI Form */}
        {methodType === 'UPI' && (
          <form onSubmit={handleSaveUpi} className="space-y-4">
            <FormInput
              label="Virtual Payment Address (VPA / UPI ID)"
              name="upiId"
              placeholder="e.g. mobile@okhdfcbank or user@paytm"
              prefixIcon="fa-at"
              value={upiForm.upiId}
              onChange={(e) => setUpiForm({ ...upiForm, upiId: e.target.value })}
              required
              helperText="Verified instantly on your next checkout."
            />

            <label className="flex items-center gap-2 text-xs text-[#5d534f] cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={upiForm.isDefault}
                onChange={(e) => setUpiForm({ ...upiForm, isDefault: e.target.checked })}
                className="accent-[#1c1713] h-4 w-4 rounded"
              />
              <span>Set as default UPI handle</span>
            </label>

            <Button type="submit" fullWidth size="lg">
              Save UPI Handle
            </Button>
          </form>
        )}
      </div>
    </BaseModal>
  )
}
