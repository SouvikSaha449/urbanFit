import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { BrowserRouter } from 'react-router-dom'
import Button from '../components/ui/Button'

describe('<Button /> UI Primitive', () => {
  it('renders standard button and fires onClick handler', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Add to Bag</Button>)

    const button = screen.getByRole('button', { name: /add to bag/i })
    fireEvent.click(button)
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('renders loading spinner and disables clicks when loading is true', () => {
    const handleClick = vi.fn()
    render(<Button loading onClick={handleClick}>Submit</Button>)

    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
    fireEvent.click(button)
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('renders as a Link when to prop is provided', () => {
    render(
      <BrowserRouter>
        <Button to="/checkout">Checkout Now</Button>
      </BrowserRouter>
    )

    const link = screen.getByRole('link', { name: /checkout now/i })
    expect(link).toHaveAttribute('href', '/checkout')
  })
})
