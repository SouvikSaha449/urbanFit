import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import CountdownTimer from '../components/ui/CountdownTimer'

describe('<CountdownTimer /> Urgency Primitive', () => {
  it('renders countdown clock with hours, minutes, and seconds', () => {
    render(<CountdownTimer targetHours={4} label="Offer ends in" />)

    expect(screen.getByText('Offer ends in')).toBeInTheDocument()
    expect(screen.getByText(/04h\s*:\s*00m\s*:\s*00s/i)).toBeInTheDocument()
  })
})
