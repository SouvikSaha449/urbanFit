import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import ErrorBoundary from '../components/ui/ErrorBoundary'

function BrokenComponent({ shouldThrow }) {
  if (shouldThrow) {
    throw new Error('Test crash inside child component')
  }
  return <div>Healthy Component</div>
}

describe('<ErrorBoundary /> Fault-Tolerant Container', () => {
  it('renders children normally when there is no error', () => {
    render(
      <ErrorBoundary>
        <BrokenComponent shouldThrow={false} />
      </ErrorBoundary>
    )

    expect(screen.getByText('Healthy Component')).toBeInTheDocument()
  })

  it('catches render errors and displays fallback UI with recovery button', () => {
    // Suppress console.error during expected crash test
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})

    render(
      <ErrorBoundary>
        <BrokenComponent shouldThrow={true} />
      </ErrorBoundary>
    )

    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument()

    spy.mockRestore()
  })
})
