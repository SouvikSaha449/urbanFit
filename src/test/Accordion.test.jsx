import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Accordion from '../components/ui/Accordion'

describe('<Accordion /> UI Primitive', () => {
  const items = [
    {
      id: 'care',
      title: 'Fabric & Care Instructions',
      content: '100% European Flax Linen. Machine wash cold.',
    },
  ]

  it('toggles expansion state when trigger header is clicked', () => {
    render(<Accordion items={items} />)

    const trigger = screen.getByRole('button', { name: /fabric & care/i })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/100% European Flax Linen/i)).toBeInTheDocument()
  })
})
