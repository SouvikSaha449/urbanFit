import { describe, it, expect } from 'vitest'

// Extract and test pure cartReducer logic
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const itemKey = `${action.payload.id}-${action.payload.selectedSize ?? ''}-${action.payload.selectedColor ?? ''}`
      const existingItem = state.items.find((item) => item.cartKey === itemKey)
      if (existingItem) {
        return {
          items: state.items.map((item) =>
            item.cartKey === itemKey
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        }
      }
      return {
        items: [
          ...state.items,
          { ...action.payload, cartKey: itemKey, quantity: 1 },
        ],
      }
    }
    case 'REMOVE_ITEM': {
      return {
        items: state.items.filter(
          (item) => (item.cartKey ?? item.id) !== action.payload
        ),
      }
    }
    case 'UPDATE_QUANTITY': {
      return {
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
      return { items: [] }
    }
    default:
      return state
  }
}

describe('cartReducer Logic', () => {
  const initialCart = { items: [] }

  it('adds a new product to an empty cart', () => {
    const product = { id: 1, title: 'Linen Shirt', price: 2499, selectedSize: 'M', selectedColor: 'Olive' }
    const nextState = cartReducer(initialCart, { type: 'ADD_ITEM', payload: product })

    expect(nextState.items).toHaveLength(1)
    expect(nextState.items[0].quantity).toBe(1)
    expect(nextState.items[0].cartKey).toBe('1-M-Olive')
  })

  it('increments quantity when adding the identical variation (same size & color)', () => {
    const product = { id: 1, title: 'Linen Shirt', price: 2499, selectedSize: 'M', selectedColor: 'Olive' }
    const state1 = cartReducer(initialCart, { type: 'ADD_ITEM', payload: product })
    const state2 = cartReducer(state1, { type: 'ADD_ITEM', payload: product })

    expect(state2.items).toHaveLength(1)
    expect(state2.items[0].quantity).toBe(2)
  })

  it('creates separate line items for different size variations of the same product', () => {
    const productM = { id: 1, title: 'Linen Shirt', price: 2499, selectedSize: 'M', selectedColor: 'Olive' }
    const productL = { id: 1, title: 'Linen Shirt', price: 2499, selectedSize: 'L', selectedColor: 'Olive' }

    const state1 = cartReducer(initialCart, { type: 'ADD_ITEM', payload: productM })
    const state2 = cartReducer(state1, { type: 'ADD_ITEM', payload: productL })

    expect(state2.items).toHaveLength(2)
    expect(state2.items[0].selectedSize).toBe('M')
    expect(state2.items[1].selectedSize).toBe('L')
  })

  it('updates quantity and removes item when quantity reaches 0', () => {
    const product = { id: 1, cartKey: '1-M-Olive', price: 2499, quantity: 2 }
    const stateWithItem = { items: [product] }

    const nextState = cartReducer(stateWithItem, {
      type: 'UPDATE_QUANTITY',
      payload: { id: '1-M-Olive', quantity: 0 },
    })

    expect(nextState.items).toHaveLength(0)
  })

  it('clears all items in the bag', () => {
    const stateWithItems = { items: [{ id: 1 }, { id: 2 }] }
    const nextState = cartReducer(stateWithItems, { type: 'CLEAR' })
    expect(nextState.items).toHaveLength(0)
  })
})
