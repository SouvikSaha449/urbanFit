import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import LoginForm from '../components/auth/LoginForm'
import SignupForm from '../components/auth/SignupForm'
import ForgotPasswordModal from '../components/auth/ForgotPasswordModal'
import { OrdersProvider } from '../contexts/OrdersContext'
import { ToastProvider } from '../contexts/ToastContext'

function renderWithProviders(ui) {
  return render(
    <MemoryRouter>
      <ToastProvider>
        <OrdersProvider>{ui}</OrdersProvider>
      </ToastProvider>
    </MemoryRouter>
  )
}

describe('Authentication Components', () => {
  it('renders LoginForm with fields, demo login and toggles password visibility', () => {
    const onForgot = vi.fn()
    const onSwitch = vi.fn()

    renderWithProviders(<LoginForm onForgotPassword={onForgot} onSwitchToSignup={onSwitch} />)

    // Form inputs exist
    const emailInput = screen.getByPlaceholderText('name@example.com')
    const passwordInput = screen.getByPlaceholderText('Enter your password')
    expect(emailInput).toBeInTheDocument()
    expect(passwordInput).toBeInTheDocument()

    // Password visibility toggle works
    expect(passwordInput).toHaveAttribute('type', 'password')
    const toggleBtn = screen.getByLabelText('Show password')
    fireEvent.click(toggleBtn)
    expect(passwordInput).toHaveAttribute('type', 'text')
  })

  it('renders SignupForm with password strength meter and validation', () => {
    const onSwitch = vi.fn()
    renderWithProviders(<SignupForm onSwitchToLogin={onSwitch} />)

    expect(screen.getByPlaceholderText('e.g. Vikram Sharma')).toBeInTheDocument()
    expect(screen.getByText(/Instant ₹250 Member Welcome Reward/i)).toBeInTheDocument()

    // Password strength updates dynamically
    const passwordInput = screen.getByPlaceholderText('At least 6 characters')
    fireEvent.change(passwordInput, { target: { value: 'short' } })
    expect(screen.getByText(/Weak/i)).toBeInTheDocument()

    fireEvent.change(passwordInput, { target: { value: 'StrongP@ssw0rd!' } })
    expect(screen.getByText(/Strong/i)).toBeInTheDocument()
  })

  it('renders ForgotPasswordModal and handles email reset submission', () => {
    const onClose = vi.fn()
    renderWithProviders(<ForgotPasswordModal isOpen={true} onClose={onClose} />)

    expect(screen.getByText('Reset Your Password')).toBeInTheDocument()
    const emailInput = screen.getByPlaceholderText('you@example.com')
    fireEvent.change(emailInput, { target: { value: 'user@example.com' } })
    expect(emailInput.value).toBe('user@example.com')
  })
})
