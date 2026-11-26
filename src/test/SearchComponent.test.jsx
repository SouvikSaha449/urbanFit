import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { SearchProvider } from '@/contexts/SearchContext'
import SearchComponent from '@/components/layout/SearchComponent'

function renderSearch() {
  return render(
    <SearchProvider>
      <SearchComponent />
    </SearchProvider>
  )
}

describe('SearchComponent', () => {
  it('renders without crashing and accepts input', () => {
    renderSearch()
    const input = screen.getByPlaceholderText(/search products/i)
    expect(input).toBeInTheDocument()

    fireEvent.change(input, { target: { value: 'linen' } })
    expect(input.value).toBe('linen')
  })

  it('shows and hides clear button based on query state', () => {
    renderSearch()
    const input = screen.getByPlaceholderText(/search products/i)

    fireEvent.change(input, { target: { value: 'hoodie' } })
    const clearBtn = screen.getByLabelText(/clear search/i)
    expect(clearBtn).toBeInTheDocument()

    fireEvent.click(clearBtn)
    expect(input.value).toBe('')
  })
})
