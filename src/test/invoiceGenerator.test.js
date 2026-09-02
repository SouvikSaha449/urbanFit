import { describe, it, expect } from 'vitest'
import { generateInvoiceHTML } from '../utils/invoiceGenerator'

describe('invoiceGenerator', () => {
  const mockOrder = {
    id: 'UF-98234',
    createdAt: '2026-09-02T10:00:00.000Z',
    customerName: 'Aarav Mehta',
    address: 'Flat 402, Signature Heights',
    city: 'Mumbai',
    state: 'Maharashtra',
    pinCode: '400051',
    phone: '+91 9876543210',
    paymentMethod: 'UPI',
    status: 'Confirmed',
    items: [
      {
        id: 'uf-men-01',
        title: 'City Core Heavyweight Hoodie',
        selectedSize: 'M',
        selectedColor: 'Stone',
        price: 2499,
        quantity: 2,
      },
    ],
    subtotal: 4998,
    discount: 500,
    shippingFee: 0,
    total: 4498,
  }

  it('generates HTML string with brand header and invoice number', () => {
    const html = generateInvoiceHTML(mockOrder)
    expect(html).toContain('URBANFIT')
    expect(html).toContain('TAX INVOICE')
    expect(html).toContain('UF-98234')
    expect(html).toContain('Aarav Mehta')
  })

  it('includes line items and tax calculations', () => {
    const html = generateInvoiceHTML(mockOrder)
    expect(html).toContain('City Core Heavyweight Hoodie')
    expect(html).toContain('Stone')
    expect(html).toContain('CGST')
    expect(html).toContain('SGST')
    expect(html).toContain('4,498')
  })

  it('handles empty or missing items gracefully', () => {
    const html = generateInvoiceHTML({ id: 'EMPTY-1' })
    expect(html).toContain('EMPTY-1')
    expect(html).toContain('TAX INVOICE')
  })
})
