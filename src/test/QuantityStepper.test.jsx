import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import QuantityStepper from '../components/ui/QuantityStepper'

describe('<QuantityStepper /> UI Primitive', () => {
  it('increments quantity when plus button is clicked', () => {
    const handleChange = vi.fn()
    render(<QuantityStepper value={2} min={1} max={10} onChange={handleChange} />)

    const plusBtn = screen.getByLabelText(/increase quantity/i)
    fireEvent.click(plusBtn)

    expect(handleChange).toHaveBeenCalledWith(3)
  })

  it('disables minus button when value reaches min bound', () => {
    const handleChange = vi.fn()
    render(<QuantityStepper value={1} min={1} max={10} onChange={handleChange} />)

    const minusBtn = screen.getByLabelText(/decrease quantity/i)
    expect(minusBtn).toBeDisabled()
  })
})
