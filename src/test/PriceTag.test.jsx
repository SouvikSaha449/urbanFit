import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import PriceTag from '../components/ui/PriceTag'
import { CurrencyProvider } from '../contexts/CurrencyContext'

describe('<PriceTag /> UI Primitive', () => {
  it('renders standard INR formatted price by default', () => {
    render(
      <CurrencyProvider>
        <PriceTag price={2499} />
      </CurrencyProvider>
    )

    expect(screen.getByText(/2,499/)).toBeInTheDocument()
  })

  it('calculates and displays percentage discount badge when originalPrice is provided', () => {
    render(
      <CurrencyProvider>
        <PriceTag price={2000} originalPrice={4000} showBadge />
      </CurrencyProvider>
    )

    // 50% discount badge
    expect(screen.getByText('-50%')).toBeInTheDocument()
    expect(screen.getByText(/4,000/)).toBeInTheDocument()
  })
})
