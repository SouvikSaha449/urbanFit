import { NextResponse } from 'next/server'
import { products } from '@/data/products'

const COUPONS = {
  FIRST20: { type: 'percent', value: 20, maxDiscount: 1000 },
  URBAN10: { type: 'percent', value: 10, maxDiscount: 500 },
  FREESHIP: { type: 'shipping', value: 0 },
}

export async function POST(request) {
  try {
    const body = await request.json()
    const items = Array.isArray(body?.items) ? body.items : []
    const rawCode = typeof body?.couponCode === 'string' ? body.couponCode.trim().toUpperCase() : ''

    if (items.length === 0) {
      return NextResponse.json(
        { valid: false, error: 'Cart is empty.' },
        { status: 400 }
      )
    }

    let subtotal = 0
    const validatedItems = []

    for (const item of items) {
      const product = products.find((p) => String(p.id) === String(item?.id))
      const qty = Number(item?.quantity) || 1
      if (!product || qty < 1) {
        return NextResponse.json(
          { valid: false, error: `Invalid item in cart: ${item?.id ?? 'unknown'}` },
          { status: 400 }
        )
      }
      const lineTotal = product.price * qty
      subtotal += lineTotal
      validatedItems.push({
        id: product.id,
        title: product.title,
        unitPrice: product.price,
        quantity: qty,
        lineTotal,
      })
    }

    let discount = 0
    let freeShipping = subtotal >= 999

    if (rawCode && COUPONS[rawCode]) {
      const coupon = COUPONS[rawCode]
      if (coupon.type === 'percent') {
        discount = Math.min(Math.round((subtotal * coupon.value) / 100), coupon.maxDiscount)
      } else if (coupon.type === 'shipping') {
        freeShipping = true
      }
    }

    const deliveryFee = freeShipping ? 0 : 99
    const total = Math.max(0, subtotal - discount) + deliveryFee

    return NextResponse.json({
      valid: true,
      items: validatedItems,
      subtotal,
      discount,
      deliveryFee,
      total,
      appliedCoupon: rawCode && COUPONS[rawCode] ? rawCode : null,
    })
  } catch {
    return NextResponse.json(
      { valid: false, error: 'Invalid JSON request body.' },
      { status: 400 }
    )
  }
}
