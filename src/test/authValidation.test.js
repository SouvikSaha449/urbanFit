import { describe, it, expect } from 'vitest'
import { validateLogin, validateSignup } from '../utils/authValidation'

describe('authValidation Utility', () => {
  describe('validateLogin', () => {
    it('returns error when email is empty', () => {
      const errs = validateLogin({ email: '', password: 'password123' })
      expect(errs.email).toBe('Email address is required')
    })

    it('returns error when email is invalid', () => {
      const errs = validateLogin({ email: 'invalid-email', password: 'password123' })
      expect(errs.email).toBe('Please enter a valid email address')
    })

    it('returns error when password is too short', () => {
      const errs = validateLogin({ email: 'valid@example.com', password: '123' })
      expect(errs.password).toBe('Password must be at least 6 characters')
    })

    it('returns no errors for valid credentials', () => {
      const errs = validateLogin({ email: 'valid@example.com', password: 'password123' })
      expect(Object.keys(errs)).toHaveLength(0)
    })
  })

  describe('validateSignup', () => {
    it('returns errors for empty fields', () => {
      const errs = validateSignup({ name: '', email: '', phone: '', password: '', agreeTerms: false })
      expect(errs.name).toBe('Full name is required')
      expect(errs.email).toBe('Email address is required')
      expect(errs.phone).toBe('Mobile number is required')
      expect(errs.password).toBe('Password is required')
      expect(errs.agreeTerms).toBe('You must agree to the Terms & Privacy Policy')
    })

    it('returns error for invalid phone number', () => {
      const errs = validateSignup({
        name: 'Riya',
        email: 'riya@example.com',
        phone: '123',
        password: 'password123',
        agreeTerms: true,
      })
      expect(errs.phone).toBe('Please enter a valid 10-digit mobile number')
    })

    it('returns no errors for valid signup data', () => {
      const errs = validateSignup({
        name: 'Riya Sen',
        email: 'riya@example.com',
        phone: '9876543210',
        password: 'password123',
        agreeTerms: true,
      })
      expect(Object.keys(errs)).toHaveLength(0)
    })
  })
})
