import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import DropdownMenu from '../components/ui/DropdownMenu'

describe('<DropdownMenu /> Compound UI Primitive', () => {
  it('opens menu, selects item, triggers onSelect and closes menu', () => {
    const handleSelect = vi.fn()

    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>Sort Options</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item onSelect={handleSelect}>Price: Low to High</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
    )

    const trigger = screen.getByRole('button', { name: /sort options/i })
    expect(screen.queryByRole('menuitem', { name: /price: low to high/i })).not.toBeInTheDocument()

    // Open dropdown
    fireEvent.click(trigger)
    const item = screen.getByRole('menuitem', { name: /price: low to high/i })
    expect(item).toBeInTheDocument()

    // Select item
    fireEvent.click(item)
    expect(handleSelect).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('menuitem')).not.toBeInTheDocument()
  })
})
