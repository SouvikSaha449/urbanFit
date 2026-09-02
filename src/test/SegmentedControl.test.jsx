import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import SegmentedControl from '../components/ui/SegmentedControl'

describe('<SegmentedControl /> UI Primitive', () => {
  const options = [
    { value: 'cm', label: 'CM' },
    { value: 'in', label: 'INCHES' },
  ]

  it('renders all options and toggles selection on click', () => {
    const handleChange = vi.fn()
    render(<SegmentedControl options={options} value="cm" onChange={handleChange} />)

    const inchTab = screen.getByRole('tab', { name: /inches/i })
    fireEvent.click(inchTab)

    expect(handleChange).toHaveBeenCalledWith('in')
  })
})
