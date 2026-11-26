import { describe, it, expect } from 'vitest'
import { POST } from '@/app/api/checkout/validate/route'
import { products } from '@/data/products'

function makeRequest(body) {
  return new Request('http://localhost:3000/api/checkout/validate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('POST /api/checkout/validate', () => {
  it('computes authoritative totals and applies FIRST20 coupon', async () => {
    const sample = products[0]
    const res = await POST(
      makeRequest({
        items: [{ id: sample.id, quantity: 2, price: 1 }],
        couponCode: 'FIRST20',
      })
    )
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data.valid).toBe(true)
    expect(data.subtotal).toBe(sample.price * 2)
    expect(data.appliedCoupon).toBe('FIRST20')
    expect(data.discount).toBeGreaterThan(0)
    expect(data.total).toBe(data.subtotal - data.discount + data.deliveryFee)
  })

  it('returns 400 for an empty cart', async () => {
    const res = await POST(makeRequest({ items: [] }))
    expect(res.status).toBe(400)
    const data = await res.json()
    expect(data.valid).toBe(false)
  })

  it('returns 400 for an unknown product id', async () => {
    const res = await POST(makeRequest({ items: [{ id: 'nonexistent-999', quantity: 1 }] }))
    expect(res.status).toBe(400)
    const data = await res.json()
    expect(data.valid).toBe(false)
  })
})
