import { describe, it, expect } from 'vitest'
import { accountReducer, ACCOUNT_ACTIONS } from '../reducers/accountReducer'

describe('accountReducer State Machine', () => {
  const initialState = {
    orders: [],
    coins: { balance: 500, history: [] },
    addresses: [{ id: 'addr-1', name: 'Home', isDefault: true }],
    paymentMethods: [{ id: 'pay-1', type: 'Card', last4: '4242', isDefault: true }],
    tickets: [],
    profile: { name: 'Ananya Roy', email: 'ananya@example.com' },
  }

  it('atomically creates order and credits 10% loyalty coins', () => {
    const newOrder = { id: 'UF99999999', total: 3000, status: 'Confirmed' }

    const nextState = accountReducer(initialState, {
      type: ACCOUNT_ACTIONS.ADD_ORDER,
      payload: newOrder,
    })

    // 1. Order was inserted at the front
    expect(nextState.orders).toHaveLength(1)
    expect(nextState.orders[0].id).toBe('UF99999999')

    // 2. 10% of ₹3000 = 300 coins credited
    expect(nextState.coins.balance).toBe(800)
    expect(nextState.coins.history).toHaveLength(1)
    expect(nextState.coins.history[0].amount).toBe(300)
    expect(nextState.coins.history[0].type).toBe('earned')
  })

  it('cancels an order with correct status transition', () => {
    const stateWithOrder = {
      ...initialState,
      orders: [{ id: 'UF1234', status: 'Confirmed' }],
    }

    const nextState = accountReducer(stateWithOrder, {
      type: ACCOUNT_ACTIONS.CANCEL_ORDER,
      payload: 'UF1234',
    })

    expect(nextState.orders[0].status).toBe('Cancelled')
  })

  it('enforces only one default address when adding a new default address', () => {
    const nextState = accountReducer(initialState, {
      type: ACCOUNT_ACTIONS.ADD_ADDRESS,
      payload: { name: 'Office', address: 'WeWork', isDefault: true },
    })

    expect(nextState.addresses).toHaveLength(2)
    const defaults = nextState.addresses.filter((a) => a.isDefault)
    expect(defaults).toHaveLength(1)
    expect(defaults[0].name).toBe('Office')
  })

  it('redeems loyalty coins with ledger entry', () => {
    const nextState = accountReducer(initialState, {
      type: ACCOUNT_ACTIONS.REDEEM_COINS,
      payload: 200,
    })

    expect(nextState.coins.balance).toBe(300)
    expect(nextState.coins.history[0].type).toBe('spent')
    expect(nextState.coins.history[0].amount).toBe(200)
  })

  it('handles LOGIN action and updates authentication status and profile', () => {
    const nextState = accountReducer(initialState, {
      type: ACCOUNT_ACTIONS.LOGIN,
      payload: { name: 'Kabir Verma', email: 'kabir@example.com' },
    })

    expect(nextState.isAuthenticated).toBe(true)
    expect(nextState.profile.name).toBe('Kabir Verma')
    expect(nextState.profile.email).toBe('kabir@example.com')
  })

  it('handles SIGNUP action, updates profile, and awards 250 welcome coins', () => {
    const nextState = accountReducer(initialState, {
      type: ACCOUNT_ACTIONS.SIGNUP,
      payload: { name: 'Riya Sen', email: 'riya@example.com', phone: '9876543210' },
    })

    expect(nextState.isAuthenticated).toBe(true)
    expect(nextState.profile.name).toBe('Riya Sen')
    expect(nextState.coins.balance).toBe(750) // 500 initial + 250 welcome
    expect(nextState.coins.history[0].reason).toBe('Atelier Club Welcome Bonus')
    expect(nextState.coins.history[0].amount).toBe(250)
  })

  it('handles LOGOUT action', () => {
    const loggedInState = { ...initialState, isAuthenticated: true }
    const nextState = accountReducer(loggedInState, {
      type: ACCOUNT_ACTIONS.LOGOUT,
    })

    expect(nextState.isAuthenticated).toBe(false)
  })
})
