/**
 * authValidation.js — Pure validation functions for Login and Sign Up forms
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateLogin(form) {
  const errors = {}

  if (!form.email?.trim()) {
    errors.email = 'Email address is required'
  } else if (!EMAIL_REGEX.test(form.email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (!form.password) {
    errors.password = 'Password is required'
  } else if (form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }

  return errors
}

export function validateSignup(form) {
  const errors = {}

  if (!form.name?.trim()) {
    errors.name = 'Full name is required'
  }

  if (!form.email?.trim()) {
    errors.email = 'Email address is required'
  } else if (!EMAIL_REGEX.test(form.email)) {
    errors.email = 'Please enter a valid email address'
  }

  const rawPhone = form.phone?.replace(/\D/g, '') || ''
  if (!form.phone?.trim()) {
    errors.phone = 'Mobile number is required'
  } else if (rawPhone.length < 10) {
    errors.phone = 'Please enter a valid 10-digit mobile number'
  }

  if (!form.password) {
    errors.password = 'Password is required'
  } else if (form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }

  if (!form.agreeTerms) {
    errors.agreeTerms = 'You must agree to the Terms & Privacy Policy'
  }

  return errors
}
