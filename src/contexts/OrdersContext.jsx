'use client'

import { createContext, useContext, useEffect, useMemo, useReducer, useCallback, useRef } from 'react'
import { accountReducer, ACCOUNT_ACTIONS } from '@/reducers/accountReducer'
import { auth } from '@/firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { logoutUser } from '@/utils/firebaseAuth'
import {
  syncUserDocumentOnAuth,
  subscribeToUserDocument,
  saveAccountStateToFirestore,
  addOrderToFirestore,
} from '@/utils/firestoreService'

const OrdersContext = createContext(null)
const ACCOUNT_STORAGE_KEY = 'urbanfit-account-state'

const DEFAULT_PROFILE = {
  name: '',
  email: '',
  phone: '',
  gender: '',
  birthday: '',
  joinedDate: '',
  avatarUrl: '',
  tier: 'Member',
  tierPoints: 0,
  nextTierPoints: 1000,
  sizePreferences: {
    top: '',
    bottom: '',
    shoe: '',
    fit: '',
  },
  notifications: {
    emailReceipts: true,
    smsAlerts: true,
    whatsappUpdates: false,
    promotions: true,
  },
}

const DEFAULT_COUPONS = [
  {
    code: 'URBAN10',
    discount: '10% OFF',
    title: 'Site-wide Seasonal Discount',
    minSpend: 1499,
    expires: '31 Dec 2026',
    category: 'All Products',
  },
  {
    code: 'FIRST20',
    discount: '20% OFF',
    title: 'First Member Purchase',
    minSpend: 1999,
    expires: '30 Nov 2026',
    category: 'New In',
  },
  {
    code: 'FREESHIP',
    discount: 'FREE DELIVERY',
    title: 'Zero Shipping Surcharge',
    minSpend: 499,
    expires: '31 Dec 2026',
    category: 'All Orders',
  },
  {
    code: 'GOLD500',
    discount: '₹500 OFF',
    title: 'Gold Club Exclusive Voucher',
    minSpend: 2999,
    expires: '15 Oct 2026',
    category: 'Apparel & Footwear',
  },
]

const DEFAULT_ACCOUNT_STATE = {
  orders: [],
  addresses: [],
  profile: DEFAULT_PROFILE,
  coins: { balance: 0, history: [] },
  paymentMethods: [],
  tickets: [],
  coupons: DEFAULT_COUPONS,
  isAuthenticated: false,
}

function readStoredAccount() {
  try {
    const raw = window.localStorage.getItem(ACCOUNT_STORAGE_KEY)
    if (!raw) return DEFAULT_ACCOUNT_STATE
    const parsed = JSON.parse(raw)

    if (
      parsed.profile?.name === 'Ananya Roy' ||
      parsed.profile?.email === 'ananya.roy@example.com' ||
      parsed.addresses?.some((a) => a.name === 'Ananya Roy')
    ) {
      window.localStorage.removeItem(ACCOUNT_STORAGE_KEY)
      return DEFAULT_ACCOUNT_STATE
    }

    return {
      ...DEFAULT_ACCOUNT_STATE,
      ...parsed,
      profile: {
        ...DEFAULT_PROFILE,
        ...(parsed.profile || {}),
      },
    }
  } catch {
    return DEFAULT_ACCOUNT_STATE
  }
}

export function OrdersProvider({ children }) {
  const [state, dispatch] = useReducer(accountReducer, DEFAULT_ACCOUNT_STATE)
  const isRemoteUpdateRef = useRef(false)
  const hasHydratedRef = useRef(false)

  useEffect(() => {
    const stored = readStoredAccount()
    hasHydratedRef.current = true
    dispatch({ type: ACCOUNT_ACTIONS.HYDRATE_LOCAL, payload: stored })
  }, [])

  useEffect(() => {
    if (!hasHydratedRef.current || typeof document === 'undefined') return
    if (state.isAuthenticated) {
      document.cookie = 'urbanfit_session=1; path=/; max-age=604800; SameSite=Lax'
    } else {
      document.cookie = 'urbanfit_session=; path=/; max-age=0; SameSite=Lax'
    }
  }, [state.isAuthenticated])

  useEffect(() => {
    if (!hasHydratedRef.current) return
    try {
      window.localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(state))
      if (isRemoteUpdateRef.current) {
        isRemoteUpdateRef.current = false
        return
      }

      if (state.profile?.uid) {
        const timeoutId = setTimeout(() => {
          saveAccountStateToFirestore(state.profile, state)
        }, 500)
        return () => clearTimeout(timeoutId)
      }
    } catch {}
  }, [state])

  const addOrder = useCallback((orderData) => {
    const newOrder = {
      id: orderData.id || `UF${Date.now().toString().slice(-8)}`,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      status: 'Confirmed',
      courier: 'BlueDart Express',
      trackingNumber: `BD${Math.floor(100000000 + Math.random() * 900000000)}IN`,
      estimatedDelivery: new Date(
        Date.now() + 4 * 24 * 60 * 60 * 1000
      ).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      ...orderData,
    }

    const earnedCoins = Math.round((newOrder.total || 0) * 0.1)
    dispatch({ type: ACCOUNT_ACTIONS.ADD_ORDER, payload: newOrder })

    const targetUser = auth.currentUser || state.profile
    if (targetUser?.uid) {
      addOrderToFirestore(targetUser, newOrder, earnedCoins).catch((err) =>
        console.warn('Direct addOrderToFirestore error:', err)
      )
    }

    return newOrder
  }, [state.profile])

  const cancelOrder = useCallback((orderId) => {
    dispatch({ type: ACCOUNT_ACTIONS.CANCEL_ORDER, payload: orderId })
  }, [])

  const addAddress = useCallback((addr) => {
    dispatch({ type: ACCOUNT_ACTIONS.ADD_ADDRESS, payload: addr })
  }, [])

  const deleteAddress = useCallback((id) => {
    dispatch({ type: ACCOUNT_ACTIONS.DELETE_ADDRESS, payload: id })
  }, [])

  const setDefaultAddress = useCallback((id) => {
    dispatch({ type: ACCOUNT_ACTIONS.SET_DEFAULT_ADDRESS, payload: id })
  }, [])

  const updateProfile = useCallback((profileUpdates) => {
    dispatch({ type: ACCOUNT_ACTIONS.UPDATE_PROFILE, payload: profileUpdates })
  }, [])

  const addPaymentMethod = useCallback((payment) => {
    dispatch({ type: ACCOUNT_ACTIONS.ADD_PAYMENT_METHOD, payload: payment })
  }, [])

  const deletePaymentMethod = useCallback((id) => {
    dispatch({ type: ACCOUNT_ACTIONS.DELETE_PAYMENT_METHOD, payload: id })
  }, [])

  const setDefaultPaymentMethod = useCallback((id) => {
    dispatch({ type: ACCOUNT_ACTIONS.SET_DEFAULT_PAYMENT, payload: id })
  }, [])

  const createTicket = useCallback((ticketData) => {
    dispatch({ type: ACCOUNT_ACTIONS.CREATE_TICKET, payload: ticketData })
  }, [])

  const redeemCoins = useCallback((amount) => {
    dispatch({ type: ACCOUNT_ACTIONS.REDEEM_COINS, payload: amount })
  }, [])

  const login = useCallback((credentials) => {
    dispatch({ type: ACCOUNT_ACTIONS.LOGIN, payload: credentials })
  }, [])

  const signup = useCallback((userData) => {
    dispatch({ type: ACCOUNT_ACTIONS.SIGNUP, payload: userData })
  }, [])

  useEffect(() => {
    let firestoreUnsub = null

    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {

          const syncedDoc = await syncUserDocumentOnAuth(firebaseUser)
          if (syncedDoc) {
            isRemoteUpdateRef.current = true
            dispatch({
              type: ACCOUNT_ACTIONS.SYNC_FIRESTORE,
              payload: syncedDoc,
            })
          }

          firestoreUnsub = subscribeToUserDocument(firebaseUser, (cloudData) => {
            if (!cloudData) return
            isRemoteUpdateRef.current = true
            dispatch({
              type: ACCOUNT_ACTIONS.SYNC_FIRESTORE,
              payload: cloudData,
            })
          })
        } catch (err) {
          console.warn('Firestore user sync warning:', err)
        }
      } else {
        if (firestoreUnsub) {
          firestoreUnsub()
          firestoreUnsub = null
        }
      }
    })

    return () => {
      unsubscribeAuth()
      if (firestoreUnsub) firestoreUnsub()
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      window.localStorage.removeItem(ACCOUNT_STORAGE_KEY)
      await logoutUser()
    } catch {}
    dispatch({ type: ACCOUNT_ACTIONS.LOGOUT })
  }, [])

  const value = useMemo(
    () => ({
      orders: state.orders,
      addresses: state.addresses,
      profile: state.profile,
      coins: state.coins,
      paymentMethods: state.paymentMethods,
      tickets: state.tickets,
      coupons: state.coupons,
      isAuthenticated: state.isAuthenticated ?? true,
      addOrder,
      cancelOrder,
      addAddress,
      deleteAddress,
      setDefaultAddress,
      updateProfile,
      addPaymentMethod,
      deletePaymentMethod,
      setDefaultPaymentMethod,
      createTicket,
      redeemCoins,
      login,
      signup,
      logout,
    }),
    [
      state,
      addOrder,
      cancelOrder,
      addAddress,
      deleteAddress,
      setDefaultAddress,
      updateProfile,
      addPaymentMethod,
      deletePaymentMethod,
      setDefaultPaymentMethod,
      createTicket,
      redeemCoins,
      login,
      signup,
      logout,
    ]
  )

  return (
    <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
  )
}

export function useOrders() {
  const context = useContext(OrdersContext)
  if (!context) throw new Error('useOrders must be used within OrdersProvider')
  return context
}
