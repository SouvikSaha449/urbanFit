/**
 * accountReducer.js — Centralized Account, Orders & Rewards State Machine
 *
 * Replaces fragmented useState hooks with predictable, atomic reducer transitions.
 */

export const ACCOUNT_ACTIONS = {
  ADD_ORDER: 'ADD_ORDER',
  CANCEL_ORDER: 'CANCEL_ORDER',
  UPDATE_PROFILE: 'UPDATE_PROFILE',
  ADD_ADDRESS: 'ADD_ADDRESS',
  DELETE_ADDRESS: 'DELETE_ADDRESS',
  SET_DEFAULT_ADDRESS: 'SET_DEFAULT_ADDRESS',
  ADD_PAYMENT_METHOD: 'ADD_PAYMENT_METHOD',
  DELETE_PAYMENT_METHOD: 'DELETE_PAYMENT_METHOD',
  SET_DEFAULT_PAYMENT: 'SET_DEFAULT_PAYMENT',
  CREATE_TICKET: 'CREATE_TICKET',
  RESOLVE_TICKET: 'RESOLVE_TICKET',
  REDEEM_COINS: 'REDEEM_COINS',
  LOGIN: 'LOGIN',
  SIGNUP: 'SIGNUP',
  LOGOUT: 'LOGOUT',
  SYNC_FIRESTORE: 'SYNC_FIRESTORE',
}

export function accountReducer(state, action) {
  switch (action.type) {
    // Cloud Firestore synchronization
    case ACCOUNT_ACTIONS.SYNC_FIRESTORE: {
      const data = action.payload
      if (!data) return state
      return {
        ...state,
        isAuthenticated: true,
        profile: {
          ...state.profile,
          ...(data.profile || {}),
          uid: data.uid || state.profile?.uid,
          docId: data.docId || data.profile?.docId || state.profile?.docId,
          name: data.profile?.name || data.displayName || state.profile?.name || '',
          email: data.profile?.email || data.email || state.profile?.email || '',
          phone: data.profile?.phone || data.phone || state.profile?.phone || '',
        },
        coins: data.coins || { balance: 0, history: [] },
        orders: Array.isArray(data.orders) ? data.orders : [],
        addresses: Array.isArray(data.addresses) ? data.addresses : [],
        paymentMethods: Array.isArray(data.paymentMethods) ? data.paymentMethods : [],
        tickets: Array.isArray(data.tickets) ? data.tickets : [],
        welcomeBonusClaimed: data.welcomeBonusClaimed ?? true,
      }
    }

    // 0. Authentication Transitions
    case ACCOUNT_ACTIONS.LOGIN: {
      return {
        ...state,
        isAuthenticated: true,
        profile: {
          ...state.profile,
          ...action.payload,
        },
      }
    }

    case ACCOUNT_ACTIONS.SIGNUP: {
      const newUser = action.payload
      const userKey = newUser.uid || newUser.email || newUser.phone || 'anonymous'
      const alreadyClaimed = state.claimedBonusUsers && state.claimedBonusUsers[userKey]
      
      const nowFormatted = new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })

      const welcomeEntry = {
        id: Date.now(),
        type: 'earned',
        amount: 250,
        reason: 'Atelier Club Welcome Bonus',
        date: nowFormatted,
      }

      return {
        ...state,
        isAuthenticated: true,
        welcomeBonusClaimed: true,
        claimedBonusUsers: {
          ...(state.claimedBonusUsers || {}),
          [userKey]: true,
        },
        profile: {
          ...state.profile,
          name: newUser.name || state.profile.name,
          email: newUser.email || state.profile.email,
          phone: newUser.phone || state.profile.phone,
          tier: 'Silver Member',
          tierPoints: 250,
          nextTierPoints: 1000,
          memberSince: state.profile.memberSince || 'August 2026',
        },
        coins: {
          balance: alreadyClaimed ? (state.coins?.balance || 0) : ((state.coins?.balance || 0) + 250),
          history: alreadyClaimed ? (state.coins?.history || []) : [welcomeEntry, ...(state.coins?.history || [])],
        },
        // Fresh accounts start with clean orders, addresses, and payment methods
        orders: [],
        addresses: [],
        paymentMethods: [],
        tickets: [],
      }
    }

    case ACCOUNT_ACTIONS.LOGOUT: {
      return {
        orders: [],
        addresses: [],
        profile: {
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
          sizePreferences: { top: '', bottom: '', shoe: '', fit: '' },
          notifications: { emailReceipts: true, smsAlerts: true, whatsappUpdates: false, promotions: true },
        },
        coins: { balance: 0, history: [] },
        paymentMethods: [],
        tickets: [],
        coupons: state.coupons || [],
        isAuthenticated: false,
      }
    }

    // 1. Orders & Automatic Coin Reward (Atomic Transaction)
    case ACCOUNT_ACTIONS.ADD_ORDER: {
      const newOrder = action.payload
      const earnedCoins = Math.round((newOrder.total || 0) * 0.1)
      const nowFormatted = new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })

      const newHistoryEntry = {
        id: Date.now(),
        type: 'earned',
        amount: earnedCoins,
        reason: `Purchase reward for order ${newOrder.id}`,
        date: nowFormatted,
      }

      return {
        ...state,
        orders: [newOrder, ...state.orders],
        coins: {
          balance: (state.coins?.balance || 0) + earnedCoins,
          history: [newHistoryEntry, ...(state.coins?.history || [])],
        },
      }
    }

    case ACCOUNT_ACTIONS.CANCEL_ORDER: {
      return {
        ...state,
        orders: state.orders.map((o) =>
          o.id === action.payload ? { ...o, status: 'Cancelled' } : o
        ),
      }
    }

    // 2. Profile Management
    case ACCOUNT_ACTIONS.UPDATE_PROFILE: {
      return {
        ...state,
        profile: { ...state.profile, ...action.payload },
      }
    }

    // 3. Addresses Management
    case ACCOUNT_ACTIONS.ADD_ADDRESS: {
      const newAddr = { ...action.payload, id: `addr-${Date.now()}` }
      let updatedAddresses
      if (newAddr.isDefault) {
        updatedAddresses = state.addresses
          .map((a) => ({ ...a, isDefault: false }))
          .concat(newAddr)
      } else {
        updatedAddresses = [...state.addresses, newAddr]
      }
      return { ...state, addresses: updatedAddresses }
    }

    case ACCOUNT_ACTIONS.DELETE_ADDRESS: {
      return {
        ...state,
        addresses: state.addresses.filter((a) => a.id !== action.payload),
      }
    }

    case ACCOUNT_ACTIONS.SET_DEFAULT_ADDRESS: {
      return {
        ...state,
        addresses: state.addresses.map((a) => ({
          ...a,
          isDefault: a.id === action.payload,
        })),
      }
    }

    // 4. Payment Methods Management
    case ACCOUNT_ACTIONS.ADD_PAYMENT_METHOD: {
      const newPayment = { ...action.payload, id: `pay-${Date.now()}` }
      let updatedPayments
      if (newPayment.isDefault) {
        updatedPayments = state.paymentMethods
          .map((p) => ({ ...p, isDefault: false }))
          .concat(newPayment)
      } else {
        updatedPayments = [...state.paymentMethods, newPayment]
      }
      return { ...state, paymentMethods: updatedPayments }
    }

    case ACCOUNT_ACTIONS.DELETE_PAYMENT_METHOD: {
      return {
        ...state,
        paymentMethods: state.paymentMethods.filter((p) => p.id !== action.payload),
      }
    }

    case ACCOUNT_ACTIONS.SET_DEFAULT_PAYMENT: {
      return {
        ...state,
        paymentMethods: state.paymentMethods.map((p) => ({
          ...p,
          isDefault: p.id === action.payload,
        })),
      }
    }

    // 5. Support & Return Tickets
    case ACCOUNT_ACTIONS.CREATE_TICKET: {
      const newTicket = {
        id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
        status: 'In Progress',
        date: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
        ...action.payload,
      }
      return {
        ...state,
        tickets: [newTicket, ...state.tickets],
      }
    }

    case ACCOUNT_ACTIONS.RESOLVE_TICKET: {
      return {
        ...state,
        tickets: state.tickets.map((t) =>
          t.id === action.payload ? { ...t, status: 'Resolved' } : t
        ),
      }
    }

    // 6. Coins Redemption
    case ACCOUNT_ACTIONS.REDEEM_COINS: {
      const amountToRedeem = action.payload
      const newBalance = Math.max(0, (state.coins?.balance || 0) - amountToRedeem)
      const nowFormatted = new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })

      const newHistoryEntry = {
        id: Date.now(),
        type: 'spent',
        amount: amountToRedeem,
        reason: 'Redeemed during order checkout',
        date: nowFormatted,
      }

      return {
        ...state,
        coins: {
          balance: newBalance,
          history: [newHistoryEntry, ...(state.coins?.history || [])],
        },
      }
    }

    default:
      return state
  }
}
