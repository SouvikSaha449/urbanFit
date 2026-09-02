export const CHECKOUT_STEPS = {
  SHIPPING: 'shipping',
  DELIVERY_SLOT: 'delivery',
  PAYMENT: 'payment',
  CONFIRMATION: 'confirmation',
}

export const initialCheckoutState = {
  currentStep: CHECKOUT_STEPS.SHIPPING,
  shippingAddress: {
    fullName: '',
    phone: '',
    pincode: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    isDefault: true,
  },
  deliverySpeed: 'standard', // 'standard' | 'express'
  paymentMethod: 'cod', // 'cod' | 'card' | 'upi'
  appliedCoupon: null,
  coinsRedeemed: 0,
  isSubmitting: false,
  error: null,
  placedOrder: null,
}

export function checkoutReducer(state, action) {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, currentStep: action.payload, error: null }

    case 'UPDATE_SHIPPING_ADDRESS':
      return {
        ...state,
        shippingAddress: { ...state.shippingAddress, ...action.payload },
      }

    case 'SET_DELIVERY_SPEED':
      return { ...state, deliverySpeed: action.payload }

    case 'SET_PAYMENT_METHOD':
      return { ...state, paymentMethod: action.payload }

    case 'APPLY_COUPON':
      return { ...state, appliedCoupon: action.payload }

    case 'REMOVE_COUPON':
      return { ...state, appliedCoupon: null }

    case 'SET_COINS':
      return { ...state, coinsRedeemed: action.payload }

    case 'START_SUBMIT':
      return { ...state, isSubmitting: true, error: null }

    case 'SUBMIT_SUCCESS':
      return {
        ...state,
        isSubmitting: false,
        placedOrder: action.payload,
        currentStep: CHECKOUT_STEPS.CONFIRMATION,
      }

    case 'SUBMIT_FAILURE':
      return { ...state, isSubmitting: false, error: action.payload }

    case 'RESET_CHECKOUT':
      return initialCheckoutState

    default:
      return state
  }
}
