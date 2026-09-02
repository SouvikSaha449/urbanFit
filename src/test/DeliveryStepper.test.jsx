import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import DeliveryStepper from '../components/ui/DeliveryStepper'

describe('<DeliveryStepper /> UI Primitive', () => {
  it('renders all 5 tracking milestones', () => {
    render(<DeliveryStepper status="In Transit" />)

    expect(screen.getByText(/Confirmed/i)).toBeInTheDocument()
    expect(screen.getByText(/Packed/i)).toBeInTheDocument()
    expect(screen.getByText(/In Transit/i)).toBeInTheDocument()
    expect(screen.getByText(/Out for Delivery/i)).toBeInTheDocument()
    expect(screen.getByText(/Delivered/i)).toBeInTheDocument()
  })
})
