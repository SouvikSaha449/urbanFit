import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile as updateFirebaseProfile,
  sendPasswordResetEmail,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  updatePassword,
  reauthenticateWithCredential,
  EmailAuthProvider,
} from 'firebase/auth'
import { auth, googleProvider } from '../firebase'

/**
 * Update current user's password in Firebase Auth
 */
export async function updateUserPassword(currentPassword, newPassword) {
  const user = auth.currentUser
  if (!user) throw new Error('No user is currently signed in.')

  // If user signed up with email/password, re-authenticate first
  if (user.email && currentPassword) {
    const cred = EmailAuthProvider.credential(user.email, currentPassword)
    await reauthenticateWithCredential(user, cred)
  }

  return updatePassword(user, newPassword)
}

/**
 * Format Firebase Auth Error codes into user-friendly messages
 */
export function getFirebaseAuthErrorMessage(error) {
  if (!error) return 'An unexpected error occurred. Please try again.'
  const code = error.code || ''

  switch (code) {
    case 'auth/email-already-in-use':
      return 'An account with this email address already exists. Please sign in instead.'
    case 'auth/invalid-email':
      return 'The email address is not valid.'
    case 'auth/user-disabled':
      return 'This user account has been disabled.'
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password. Please check your credentials.'
    case 'auth/weak-password':
      return 'Password is too weak. Please use at least 6 characters.'
    case 'auth/popup-closed-by-user':
      return 'Sign-in popup was closed before completing.'
    case 'auth/cancelled-popup-request':
      return 'Sign-in process was cancelled.'
    case 'auth/operation-not-allowed':
      return 'Phone sign-in is not enabled yet in your Firebase Console. Go to Firebase Console > Authentication > Sign-in method > Enable Phone.'
    case 'auth/invalid-phone-number':
      return 'Invalid phone number format. Please include your country code (e.g. +91 9876543210).'
    case 'auth/invalid-verification-code':
      return 'Invalid verification OTP code. For test numbers, use 123456.'
    case 'auth/code-expired':
      return 'The OTP has expired. Please request a new code.'
    case 'auth/quota-exceeded':
      return 'Daily SMS limit reached on the Spark plan. Please use your test phone number in Firebase Console.'
    case 'auth/invalid-app-credential':
    case 'auth/captcha-check-failed':
      return 'reCAPTCHA verification failed. If testing locally, add localhost to authorized domains in Firebase Console.'
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.'
    default:
      return error.message || 'Authentication failed. Please check your details.'
  }
}

/**
 * Sign up with Email, Password and Display Name
 */
export async function signupWithEmail(email, password, fullName = '', phone = '') {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password)
  if (fullName && auth.currentUser) {
    try {
      await updateFirebaseProfile(auth.currentUser, { displayName: fullName })
    } catch {}
  }
  return userCredential.user
}

/**
 * Sign in with Email and Password
 */
export async function loginWithEmail(email, password) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password)
  return userCredential.user
}

/**
 * Sign in with Google Popup
 */
export async function loginWithGoogle() {
  const userCredential = await signInWithPopup(auth, googleProvider)
  return userCredential.user
}

/**
 * Send Password Reset Email
 */
export async function sendPasswordReset(email) {
  return sendPasswordResetEmail(auth, email)
}

/**
 * Initialize invisible Recaptcha Verifier for Phone Auth
 */
export function initPhoneRecaptcha(containerId = 'phone-recaptcha-container') {
  if (typeof window === 'undefined') return null

  try {
    if (window.recaptchaVerifier) {
      window.recaptchaVerifier.clear()
      window.recaptchaVerifier = null
    }
  } catch {}

  // Ensure DOM container exists
  let container = document.getElementById(containerId)
  if (!container) {
    container = document.createElement('div')
    container.id = containerId
    container.style.display = 'none'
    document.body.appendChild(container)
  }

  try {
    window.recaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
      size: 'invisible',
      callback: () => {},
      'expired-callback': () => {},
    })
    return window.recaptchaVerifier
  } catch (err) {
    console.warn('RecaptchaVerifier init error:', err)
    return null
  }
}

/**
 * Send OTP to Phone Number
 */
export async function sendPhoneOtp(phoneNumber, verifier) {
  const appVerifier = verifier || window.recaptchaVerifier || initPhoneRecaptcha()
  return signInWithPhoneNumber(auth, phoneNumber, appVerifier)
}

/**
 * Verify OTP Code from confirmation result
 */
export async function verifyPhoneOtp(confirmationResult, otpCode) {
  const userCredential = await confirmationResult.confirm(otpCode)
  return userCredential.user
}

/**
 * Sign Out
 */
export async function logoutUser() {
  return signOut(auth)
}
