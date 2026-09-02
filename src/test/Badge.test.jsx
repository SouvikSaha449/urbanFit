import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Badge from '../components/ui/Badge'

describe('<Badge /> UI Primitive', () => {
  it('renders text with sale variant styling', () => {
    render(<Badge variant="sale">-30% OFF</Badge>)
    expect(screen.getByText('-30% OFF')).toBeInTheDocument()
  })

  it('renders live pulsing dot when dot prop is enabled', () => {
    const { container } = render(<Badge variant="success" dot>In Transit</Badge>)
    expect(container.querySelector('.animate-pulse')).toBeInTheDocument()
  })
})
