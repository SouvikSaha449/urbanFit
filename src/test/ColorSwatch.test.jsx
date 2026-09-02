import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import ColorSwatch from '../components/ui/ColorSwatch'

describe('<ColorSwatch /> UI Primitive', () => {
  it('renders swatch with correct title and triggers onClick', () => {
    const handleClick = vi.fn()
    render(<ColorSwatch color="Olive" onClick={handleClick} />)

    const button = screen.getByRole('button', { name: /select color olive/i })
    expect(button).toBeInTheDocument()

    fireEvent.click(button)
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('displays aria-pressed="true" when selected', () => {
    render(<ColorSwatch color="Charcoal" selected />)
    const button = screen.getByRole('button', { name: /select color charcoal/i })
    expect(button).toHaveAttribute('aria-pressed', 'true')
  })
})
