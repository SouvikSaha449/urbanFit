import { describe, it, expect } from 'vitest'
import {
  checkoutReducer,
  initialCheckoutState,
  CHECKOUT_STEPS,
} from '../reducers/checkoutReducer'

describe('checkoutReducer State Machine', () => {
  it('updates current step from shipping to payment', () => {
    const nextState = checkoutReducer(initialCheckoutState, {
      type: 'SET_STEP',
      payload: CHECKOUT_STEPS.PAYMENT,
    })

    expect(nextState.currentStep).toBe(CHECKOUT_STEPS.PAYMENT)
  })

  it('updates partial shipping address fields cleanly', () => {
    const nextState = checkoutReducer(initialCheckoutState, {
      type: 'UPDATE_SHIPPING_ADDRESS',
      payload: { fullName: 'Priya Sharma', city: 'Mumbai', pincode: '400001' },
    })

    expect(nextState.shippingAddress.fullName).toBe('Priya Sharma')
    expect(nextState.shippingAddress.city).toBe('Mumbai')
    expect(nextState.shippingAddress.pincode).toBe('400001')
  })

  it('applies and removes promo coupons', () => {
    const coupon = { code: 'URBAN15', discountPct: 15 }
    const stateWithCoupon = checkoutReducer(initialCheckoutState, {
      type: 'APPLY_COUPON',
      payload: coupon,
    })

    expect(stateWithCoupon.appliedCoupon.code).toBe('URBAN15')

    const stateRemoved = checkoutReducer(stateWithCoupon, {
      type: 'REMOVE_COUPON',
    })

    expect(stateRemoved.appliedCoupon).toBeNull()
  })

  it('handles start submission and success transition to confirmation', () => {
    const submittingState = checkoutReducer(initialCheckoutState, {
      type: 'START_SUBMIT',
    })
    expect(submittingState.isSubmitting).toBe(true)

    const placedOrder = { id: 'UF83910214', total: 4200 }
    const confirmedState = checkoutReducer(submittingState, {
      type: 'SUBMIT_SUCCESS',
      payload: placedOrder,
    })

    expect(confirmedState.isSubmitting).toBe(false)
    expect(confirmedState.currentStep).toBe(CHECKOUT_STEPS.CONFIRMATION)
    expect(confirmedState.placedOrder.id).toBe('UF83910214')
  })
})
