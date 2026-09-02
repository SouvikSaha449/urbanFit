import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import WishlistButton from '../components/ui/WishlistButton'
import { WishlistProvider } from '../contexts/WishlistContext'
import { ToastProvider } from '../contexts/ToastContext'

describe('<WishlistButton /> UI Primitive', () => {
  const mockProduct = { id: 101, title: 'Tailored Linen Shirt' }

  it('renders heart button and toggles wishlist state on click', () => {
    render(
      <ToastProvider>
        <WishlistProvider>
          <WishlistButton product={mockProduct} />
        </WishlistProvider>
      </ToastProvider>
    )

    const button = screen.getByRole('button', { name: /save to wishlist/i })
    expect(button).toBeInTheDocument()

    // Click to add to wishlist
    fireEvent.click(button)
    expect(screen.getByRole('button', { name: /remove from wishlist/i })).toBeInTheDocument()

    // Click to remove from wishlist
    fireEvent.click(button)
    expect(screen.getByRole('button', { name: /save to wishlist/i })).toBeInTheDocument()
  })
})
