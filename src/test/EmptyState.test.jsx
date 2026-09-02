import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { BrowserRouter } from 'react-router-dom'
import EmptyState from '../components/ui/EmptyState'

describe('<EmptyState /> UI Primitive', () => {
  it('renders title, description and action link', () => {
    render(
      <BrowserRouter>
        <EmptyState
          icon="fa-bag-shopping"
          title="Your shopping bag is empty"
          description="Explore our latest collection"
          action={{ label: 'Explore Shop', href: '/products' }}
        />
      </BrowserRouter>
    )

    expect(screen.getByText('Your shopping bag is empty')).toBeInTheDocument()
    expect(screen.getByText('Explore our latest collection')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /explore shop/i })).toHaveAttribute('href', '/products')
  })
})
