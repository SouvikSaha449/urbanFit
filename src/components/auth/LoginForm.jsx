import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useOrders } from '../../contexts/OrdersContext'
import { useToast } from '../../contexts/ToastContext'
import { useAuthForm } from '../../hooks/useAuthForm'
import { validateLogin } from '../../utils/authValidation'
import { loginWithEmail, getFirebaseAuthErrorMessage } from '../../utils/firebaseAuth'
import AuthInput from './AuthInput'
import SocialAuthButtons from './SocialAuthButtons'
import PhoneAuthModal from './PhoneAuthModal'

export default function LoginForm({ onForgotPassword, onSwitchToSignup }) {
  const { login } = useOrders()
  const { addToast } = useToast()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const redirectPath = searchParams.get('redirect') || '/profile'
  const [isPhoneAuthOpen, setIsPhoneAuthOpen] = useState(false)
  const [firebaseSubmitting, setFirebaseSubmitting] = useState(false)

  function handleLoginSuccess(userData, message = 'Welcome back to UrbanFit!') {
    login(userData)
    addToast({ message, type: 'success' })
    navigate(redirectPath)
  }

  const { form, errors, setField, handleSubmit } = useAuthForm({
    initialValues: { email: '', password: '', rememberMe: true },
    validator: validateLogin,
    onSubmit: async (values) => {
      setFirebaseSubmitting(true)
      try {
        const firebaseUser = await loginWithEmail(values.email.trim(), values.password)
        handleLoginSuccess({
          email: firebaseUser.email,
          name:
            firebaseUser.displayName ||
            values.email
              .split('@')[0]
              .replace('.', ' ')
              .replace(/\b\w/g, (l) => l.toUpperCase()),
          uid: firebaseUser.uid,
        })
      } catch (err) {
        console.error('Firebase Login Error:', err)
        addToast({ message: getFirebaseAuthErrorMessage(err), type: 'error' })
      } finally {
        setFirebaseSubmitting(false)
      }
    },
  })

  return (
    <div className="space-y-5 text-left">
      {/* 1. Main Email & Password Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthInput
          label="Email Address"
          type="email"
          value={form.email}
          onChange={(e) => setField('email', e.target.value)}
          placeholder="name@example.com"
          error={errors.email}
          autoComplete="email"
        />

        <div>
          <AuthInput
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) => setField('password', e.target.value)}
            placeholder="Enter your password"
            error={errors.password}
            autoComplete="current-password"
            extraHeader={
              <button
                type="button"
                onClick={() => onForgotPassword(form.email)}
                className="text-[11px] font-semibold text-[#b0875a] hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            }
          />
        </div>

        <div className="flex items-center justify-between text-xs pt-0.5">
          <label className="flex items-center gap-2 text-[#4d4541] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.rememberMe}
              onChange={(e) => setField('rememberMe', e.target.checked)}
              className="h-4 w-4 rounded border-[#d9cdc4] accent-[#1c1713] cursor-pointer"
            />
            <span className="text-xs">Remember me</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={firebaseSubmitting}
          className="w-full rounded-full bg-[#1c1713] py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#b0875a] transition cursor-pointer shadow-md disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
        >
          {firebaseSubmitting ? (
            <i className="fa-solid fa-circle-notch animate-spin text-xs" />
          ) : (
            <span>Sign In</span>
          )}
        </button>
      </form>

      {/* 2. Divider & Social Login Options */}
      <SocialAuthButtons
        onSelectProvider={(p, user) =>
          handleLoginSuccess(
            user || { name: `${p} Member`, email: `member@${p.toLowerCase()}.com` },
            `Signed in with ${p}!`
          )
        }
        onOpenPhoneAuth={() => setIsPhoneAuthOpen(true)}
      />

      {/* 3. Bottom Register Link */}
      <p className="text-center text-xs text-[#5d534f] pt-2">
        Don't have an account?{' '}
        <button
          type="button"
          onClick={onSwitchToSignup}
          className="font-bold text-[#1c1713] hover:text-[#b0875a] hover:underline cursor-pointer"
        >
          Create account
        </button>
      </p>

      {/* Phone OTP Modal */}
      <PhoneAuthModal
        isOpen={isPhoneAuthOpen}
        onClose={() => setIsPhoneAuthOpen(false)}
        onSuccess={(user) => handleLoginSuccess(user, 'Signed in with Phone OTP!')}
      />
    </div>
  )
}
