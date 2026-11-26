'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useOrders } from '@/contexts/OrdersContext'
import { useToast } from '@/contexts/ToastContext'
import { useAuthForm } from '@/hooks/useAuthForm'
import { validateSignup } from '@/utils/authValidation'
import { signupWithEmail, getFirebaseAuthErrorMessage } from '@/utils/firebaseAuth'
import AuthInput from './AuthInput'
import PasswordStrengthCheck from './PasswordStrengthCheck'
import MemberPerkCallout from './MemberPerkCallout'
import SocialAuthButtons from './SocialAuthButtons'
import PhoneAuthModal from './PhoneAuthModal'

export default function SignupForm({ onSwitchToLogin }) {
  const { signup } = useOrders()
  const { addToast } = useToast()
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectPath = searchParams.get('redirect') || '/profile'
  const [isPhoneAuthOpen, setIsPhoneAuthOpen] = useState(false)
  const [firebaseSubmitting, setFirebaseSubmitting] = useState(false)

  const { form, errors, setField, handleSubmit } = useAuthForm({
    initialValues: { name: '', email: '', phone: '', password: '', agreeTerms: true },
    validator: validateSignup,
    onSubmit: async (values) => {
      setFirebaseSubmitting(true)
      try {
        const user = await signupWithEmail(
          values.email.trim(),
          values.password,
          values.name.trim(),
          values.phone.trim()
        )

        signup({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          uid: user.uid,
        })

        addToast({ message: '🎉 Welcome to UrbanFit! ₹250 Welcome Reward credited.', type: 'success' })
        router.push(redirectPath)
      } catch (err) {
        console.error('Firebase Signup Error:', err)
        addToast({ message: getFirebaseAuthErrorMessage(err), type: 'error' })
      } finally {
        setFirebaseSubmitting(false)
      }
    },
  })

  function handleSocialSuccess(provider, userData) {
    signup({
      name: userData.name,
      email: userData.email,
      phone: userData.phone || '',
      uid: userData.uid,
    })
    router.push(redirectPath)
  }

  return (
    <div className="space-y-4 text-left">
      <MemberPerkCallout />

      <form onSubmit={handleSubmit} className="space-y-3">
        <AuthInput
          label="Full Name"
          value={form.name}
          onChange={(e) => setField('name', e.target.value)}
          placeholder="e.g. Vikram Sharma"
          error={errors.name}
        />

        <AuthInput
          label="Email Address"
          type="email"
          value={form.email}
          onChange={(e) => setField('email', e.target.value)}
          placeholder="you@example.com"
          error={errors.email}
        />

        <AuthInput
          label="Mobile Number (for order delivery updates)"
          type="tel"
          inputMode="numeric"
          value={form.phone}
          onChange={(e) => setField('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
          placeholder="10-digit mobile number"
          error={errors.phone}
        />

        <div>
          <AuthInput
            label="Create Password"
            type="password"
            value={form.password}
            onChange={(e) => setField('password', e.target.value)}
            placeholder="At least 6 characters"
            error={errors.password}
          />
          <PasswordStrengthCheck password={form.password} />
        </div>

        <div className="pt-1">
          <label className="flex items-start gap-2 text-xs text-[#4d4541] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.agreeTerms}
              onChange={(e) => setField('agreeTerms', e.target.checked)}
              className="h-4 w-4 rounded border-[#d9cdc4] accent-[#1c1713] cursor-pointer mt-0.5"
            />
            <span className="text-[11px] leading-relaxed text-[#5d534f]">
              I agree to the UrbanFit <Link href="/legal" className="text-[#1c1713] font-semibold hover:underline">Terms</Link> and <Link href="/legal" className="text-[#1c1713] font-semibold hover:underline">Privacy Policy</Link>.
            </span>
          </label>
          {errors.agreeTerms && <p className="mt-1 text-[11px] font-semibold text-[#b56c51]">{errors.agreeTerms}</p>}
        </div>

        <button
          type="submit"
          disabled={firebaseSubmitting}
          className="w-full rounded-full bg-[#1c1713] py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#b0875a] transition cursor-pointer shadow-md disabled:opacity-50 mt-2 flex items-center justify-center gap-2"
        >
          {firebaseSubmitting ? (
            <i className="fa-solid fa-circle-notch animate-spin text-xs" />
          ) : (
            <span>Create Account</span>
          )}
        </button>
      </form>

      <SocialAuthButtons
        onSelectProvider={handleSocialSuccess}
        onOpenPhoneAuth={() => setIsPhoneAuthOpen(true)}
      />

      <p className="text-center text-xs text-[#5d534f] pt-1">
        Already have an account?{' '}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="font-bold text-[#1c1713] hover:text-[#b0875a] hover:underline cursor-pointer"
        >
          Sign In
        </button>
      </p>

      {/* Phone OTP Modal */}
      <PhoneAuthModal
        isOpen={isPhoneAuthOpen}
        onClose={() => setIsPhoneAuthOpen(false)}
        onSuccess={(user) => handleSocialSuccess('Phone', user)}
      />
    </div>
  )
}
