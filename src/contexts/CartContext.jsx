import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useCallback,
  useState,
} from 'react'
import { auth } from '../firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { syncCartToFirestore, getUserFromFirestore } from '../utils/firestoreService'

const CartStateContext = createContext(null)
const CartDispatchContext = createContext(null)
const CART_STORAGE_KEY = 'urbanfit-cart'

function readStoredCart() {
  try {
    const stored = window.localStorage.getItem(CART_STORAGE_KEY)
    return stored ? JSON.parse(stored) : { items: [], coupon: null }
  } catch {
    return { items: [], coupon: null }
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'SYNC_EXTERNAL': {
      if (Array.isArray(action.payload)) {
        return { ...state, items: action.payload }
      }
      return {
        items: action.payload?.items || [],
        coupon: action.payload?.coupon ?? null,
      }
    }
    case 'SYNC_FIRESTORE_CART': {
      if (!action.payload) return state
      return {
        items: action.payload.items || state.items,
        coupon: action.payload.coupon ?? state.coupon ?? null,
      }
    }
    case 'ADD_ITEM': {
      const itemKey = `${action.payload.id}-${action.payload.selectedSize ?? ''}-${action.payload.selectedColor ?? ''}`
      const qty = action.payload.quantity ?? 1
      const existingItem = state.items.find((item) => item.cartKey === itemKey)
      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.cartKey === itemKey
              ? { ...item, quantity: item.quantity + qty }
              : item
          ),
        }
      }

      return {
        ...state,
        items: [
          ...state.items,
          { ...action.payload, cartKey: itemKey, quantity: qty },
        ],
      }
    }
    case 'REMOVE_ITEM': {
      return {
        ...state,
        items: state.items.filter(
          (item) => (item.cartKey ?? item.id) !== action.payload
        ),
      }
    }
    case 'UPDATE_QUANTITY': {
      return {
        ...state,
        items: state.items
          .map((item) =>
            (item.cartKey ?? item.id) === action.payload.id
              ? { ...item, quantity: Math.max(0, action.payload.quantity) }
              : item
          )
          .filter((item) => item.quantity > 0),
      }
    }
    case 'CLEAR': {
      return { ...state, items: [], coupon: null }
    }
    case 'APPLY_COUPON': {
      return { ...state, coupon: action.payload }
    }
    case 'REMOVE_COUPON': {
      return { ...state, coupon: null }
    }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const initialData = useMemo(() => {
    const stored = readStoredCart()
    if (Array.isArray(stored)) {
      return { items: stored, coupon: null }
    }
    return { items: stored.items || [], coupon: stored.coupon ?? null }
  }, [])

  const [state, dispatch] = useReducer(cartReducer, initialData)
  const [currentUser, setCurrentUser] = useState(null)

  // Listen to Auth State and hydrate cart from Firestore / migrate local items
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user)
      if (user?.uid) {
        try {
          const localCart = readStoredCart()
          const cloudUser = await getUserFromFirestore(user)
          if (cloudUser?.cart && Array.isArray(cloudUser.cart.items) && cloudUser.cart.items.length > 0) {
            dispatch({ type: 'SYNC_FIRESTORE_CART', payload: cloudUser.cart })
          } else if (localCart?.items && localCart.items.length > 0) {
            syncCartToFirestore(user, localCart)
          }
        } catch (err) {
          console.warn('Cart Firestore sync error:', err)
        }
      }
    })
    return () => unsubscribe()
  }, [])

  // 1. Sync state to localStorage & Cloud Firestore (debounced to avoid write exhaustion)
  useEffect(() => {
    try {
      const payload = { items: state.items || [], coupon: state.coupon ?? null }
      window.localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(payload)
      )
      if (currentUser?.uid) {
        const timeoutId = setTimeout(() => {
          syncCartToFirestore(currentUser, payload)
        }, 400)
        return () => clearTimeout(timeoutId)
      }
    } catch {}
  }, [state.items, state.coupon, currentUser])

  // 2. Multi-Tab Live Sync (React to changes from other browser tabs)
  useEffect(() => {
    function handleStorage(event) {
      if (event.key === CART_STORAGE_KEY && event.newValue) {
        try {
          const remoteItems = JSON.parse(event.newValue)
          dispatch({ type: 'SYNC_EXTERNAL', payload: remoteItems })
        } catch {}
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  // 3. Stable Action Dispatches
  const addToCart = useCallback((product) => {
    dispatch({ type: 'ADD_ITEM', payload: product })
  }, [])

  const removeFromCart = useCallback((id) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id })
  }, [])

  const updateQuantity = useCallback((id, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' })
  }, [])

  const applyCoupon = useCallback((coupon) => {
    dispatch({ type: 'APPLY_COUPON', payload: coupon })
  }, [])

  const removeCoupon = useCallback(() => {
    dispatch({ type: 'REMOVE_COUPON' })
  }, [])

  const dispatchValue = useMemo(
    () => ({ addToCart, removeFromCart, updateQuantity, clearCart, applyCoupon, removeCoupon }),
    [addToCart, removeFromCart, updateQuantity, clearCart, applyCoupon, removeCoupon]
  )

  // 4. Computed State
  const stateValue = useMemo(() => {
    const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = state.items.reduce(
      (sum, item) => sum + (item.price || 0) * item.quantity,
      0
    )

    let couponDiscount = 0
    if (state.coupon) {
      if (state.coupon.discountPct) {
        couponDiscount = Math.round((subtotal * state.coupon.discountPct) / 100)
      } else if (state.coupon.discountFlat) {
        couponDiscount = Math.min(subtotal, state.coupon.discountFlat)
      } else if (state.coupon.type === 'percent') {
        couponDiscount = Math.round((subtotal * state.coupon.value) / 100)
      } else if (state.coupon.type === 'flat') {
        couponDiscount = Math.min(subtotal, state.coupon.value)
      }
    }

    return {
      items: state.items,
      totalItems,
      subtotal,
      coupon: state.coupon,
      couponDiscount,
    }
  }, [state.items, state.coupon])

  return (
    <CartDispatchContext.Provider value={dispatchValue}>
      <CartStateContext.Provider value={stateValue}>
        {children}
      </CartStateContext.Provider>
    </CartDispatchContext.Provider>
  )
}

export function useCartState() {
  const context = useContext(CartStateContext)
  if (!context) throw new Error('useCartState must be used within CartProvider')
  return context
}

export function useCartActions() {
  const context = useContext(CartDispatchContext)
  if (!context) throw new Error('useCartActions must be used within CartProvider')
  return context
}

export function useCart() {
  const state = useCartState()
  const actions = useCartActions()
  return { ...state, ...actions }
}
