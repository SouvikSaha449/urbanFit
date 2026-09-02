import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { BrowserRouter } from 'react-router-dom'
import OrderItemRow from '../components/ui/OrderItemRow'
import { CurrencyProvider } from '../contexts/CurrencyContext'

describe('<OrderItemRow /> Universal Line Item Primitive', () => {
  const mockItem = {
    id: 1,
    title: 'Relaxed Ribbed Knit Tee',
    price: 1499,
    quantity: 2,
    selectedSize: 'L',
    selectedColor: 'Oatmeal',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518',
  }

  it('renders title, size, color, quantity, and subtotal price', () => {
    render(
      <BrowserRouter>
        <CurrencyProvider>
          <OrderItemRow item={mockItem} variant="summary" />
        </CurrencyProvider>
      </BrowserRouter>
    )

    expect(screen.getByText('Relaxed Ribbed Knit Tee')).toBeInTheDocument()
    expect(screen.getByText(/Size: L/i)).toBeInTheDocument()
    expect(screen.getByText(/Oatmeal/i)).toBeInTheDocument()
    expect(screen.getByText(/Qty: 2/i)).toBeInTheDocument()
    expect(screen.getByText(/2,998/)).toBeInTheDocument() // 1499 * 2
  })
})
