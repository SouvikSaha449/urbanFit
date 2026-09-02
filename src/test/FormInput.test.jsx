import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import FormInput from '../components/ui/FormInput'

describe('<FormInput /> UI Primitive', () => {
  it('connects label to input via deterministic useId', () => {
    render(<FormInput label="Full Name" name="fullName" placeholder="Enter name" />)

    const input = screen.getByLabelText(/full name/i)
    expect(input).toBeInTheDocument()
  })

  it('renders error message and connects aria-invalid', () => {
    render(
      <FormInput
        label="Email Address"
        name="email"
        error="Please enter a valid email address"
      />
    )

    const input = screen.getByLabelText(/email address/i)
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument()
  })
})
