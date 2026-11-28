'use client'

import { useState, useReducer } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCart } from '@/contexts/CartContext'
import { useOrders } from '@/contexts/OrdersContext'
import { useToast } from '@/contexts/ToastContext'
import PageShell from '@/components/ui/PageShell'
import PageHeaderNav from '@/components/ui/PageHeaderNav'
import StepIndicator from '@/components/checkout/StepIndicator'
import ContactStep from '@/components/checkout/ContactStep'
import PaymentStep from '@/components/checkout/PaymentStep'
import ConfirmationScreen from '@/components/checkout/ConfirmationScreen'
import OrderSummaryPanel from '@/components/checkout/OrderSummaryPanel'
import { checkoutReducer, initialCheckoutState } from '@/reducers/checkoutReducer'

const REQUIRED_FIELDS = ['name', 'email', 'phone', 'address', 'city', 'state', 'pincode']

function validate(form) {
  const e = {}
  REQUIRED_FIELDS.forEach((f) => {
    if (!form[f]?.trim()) e[f] = 'Required'
  })
  if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email'
  if (form.phone && !/^\d{10}$/.test(form.phone)) e.phone = 'Enter a 10-digit number'
  if (form.pincode && !/^\d{6}$/.test(form.pincode)) e.pincode = 'Enter a 6-digit PIN code'
  return e
}

export default function CheckoutPage() {
  const { items, subtotal, totalItems, clearCart, coupon, couponDiscount } = useCart()
  const { addOrder, profile } = useOrders()
  const { addToast } = useToast()
  const router = useRouter()

  const [checkoutState, dispatch] = useReducer(checkoutReducer, initialCheckoutState)
  const [form, setForm] = useState({
    name: '',
    email: profile?.email ?? '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    payment: 'cod',
  })
  const [errors, setErrors] = useState({})
  const [step, setStep] = useState(1)
  const discount = couponDiscount || 0
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderNumber] = useState(() => `UF${Date.now().toString().slice(-8)}`)
  const [placedOrder, setPlacedOrder] = useState(null)

  function updateField(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
    dispatch({ type: 'UPDATE_SHIPPING_ADDRESS', payload: { [field]: value } })
    if (errors[field]) setErrors((e) => ({ ...e, [field]: '' }))
  }

  function continueToPayment() {
    const e = validate(form)
    setErrors(e)
    if (Object.keys(e).length === 0) {
      dispatch({ type: 'SET_STEP', payload: 'payment' })
      setStep(2)
    }
  }

  async function placeOrder() {
    dispatch({ type: 'START_SUBMIT' })
    let verifiedSubtotal = subtotal
    let verifiedDiscount = discount
    let deliveryFee = subtotal >= 999 ? 0 : 99
    let totalAmount = Math.max(0, subtotal - discount) + deliveryFee

    try {
      const res = await fetch('/api/checkout/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({ id: i.id, quantity: i.quantity })),
          couponCode: coupon?.code || '',
        }),
      })
      if (res.ok) {
        const data = await res.json()
        if (data.valid) {
          verifiedSubtotal = data.subtotal
          verifiedDiscount = data.discount
          deliveryFee = data.deliveryFee
          totalAmount = data.total
        }
      }
    } catch {

    }

    const newOrder = addOrder({
      id: orderNumber,
      items: [...items],
      subtotal: verifiedSubtotal,
      discount: verifiedDiscount,
      deliveryFee,
      total: totalAmount,
      paymentMethod: form.payment === 'cod' ? 'Cash on Delivery' : form.payment === 'upi' ? 'UPI' : 'Card',
      shippingAddress: { ...form }
    })

    dispatch({ type: 'SUBMIT_SUCCESS', payload: newOrder })
    setPlacedOrder(newOrder)
    clearCart()
    setOrderPlaced(true)
    addToast({
      message: `Order ${newOrder.id} placed successfully!`,
      type: 'success',
      action: { label: 'Track Order', href: `/track-order?id=${newOrder.id}` }
    })
  }

  if (items.length === 0 && !orderPlaced) {
    return (
      <PageShell maxWidth="max-w-3xl" py="py-16">
        <PageHeaderNav
          backTo="/products"
          backLabel="Back to Shop"
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Checkout' }]}
        />
        <div className="flex flex-col items-center text-center mt-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">UrbanFit</p>
          <h1 className="mt-3 text-3xl font-bold uppercase tracking-[0.12em] text-[#1c1713]">Your bag is empty</h1>
          <p className="mt-4 text-[#4d4541]">Add something you love before starting checkout.</p>
          <Link
            href="/products"
            className="mt-6 rounded-full bg-[#1c1713] px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b0875a] transition"
          >
            Continue shopping
          </Link>
        </div>
      </PageShell>
    )
  }

  if (orderPlaced) {
    return (
      <ConfirmationScreen
        form={form}
        orderNumber={orderNumber}
        order={placedOrder}
        onContinue={() => router.push('/products')}
      />
    )
  }

  return (
    <PageShell maxWidth="max-w-6xl" py="py-6 sm:py-8 lg:py-10">
      <PageHeaderNav
        backTo="/cart"
        backLabel="Back to Bag"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Bag', href: '/cart' },
          { label: 'Checkout' }
        ]}
      />

      <div className="mt-4 sm:mt-6 mb-6 sm:mb-8 text-center sm:text-left">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">UrbanFit Checkout</p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-bold uppercase tracking-[0.1em] text-[#1c1713]">
          Finalize Order
        </h1>
      </div>

      <StepIndicator currentStep={step} />

      <div className="grid grid-cols-1 md:grid-cols-[1fr_340px] lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px] gap-6 lg:gap-10 items-start">

        <div className="min-w-0 order-2 md:order-1">
          {step === 1 && (
            <ContactStep
              form={form}
              errors={errors}
              updateField={updateField}
              onContinue={continueToPayment}
            />
          )}

          {step === 2 && (
            <PaymentStep
              form={form}
              updateField={updateField}
              onBack={() => setStep(1)}
              onPlace={placeOrder}
            />
          )}
        </div>

        <div className="order-1 md:order-2 lg:sticky lg:top-24">
          <OrderSummaryPanel
            items={items}
            subtotal={subtotal}
            totalItems={totalItems}
            discount={discount}
            step={step}
            onContinue={continueToPayment}
            onPlace={placeOrder}
          />
        </div>
      </div>
    </PageShell>
  )
}
