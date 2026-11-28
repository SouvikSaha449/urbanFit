import { useState } from 'react'
import BaseModal from '@/components/ui/BaseModal'
import { useToast } from '@/contexts/ToastContext'
import { sendPasswordReset, getFirebaseAuthErrorMessage } from '@/utils/firebaseAuth'

export default function ForgotPasswordModal({ isOpen, onClose, initialEmail = '' }) {
  const { addToast } = useToast()
  const [email, setEmail] = useState(initialEmail)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim() || !email.includes('@')) {
      addToast({ message: 'Please enter a valid email address.', type: 'error' })
      return
    }

    setLoading(true)
    try {
      await sendPasswordReset(email.trim())
      setSubmitted(true)
      addToast({
        message: `Password reset instructions sent to ${email}`,
        type: 'success',
      })
    } catch (err) {
      console.error('Password Reset Error:', err)
      addToast({ message: getFirebaseAuthErrorMessage(err), type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  function handleReset() {
    setSubmitted(false)
    setEmail('')
    onClose()
  }

  return (
    <BaseModal isOpen={isOpen} onClose={handleReset} title="Reset Your Password" size="sm">
      <div className="p-5 sm:p-6 text-left space-y-4">
        {submitted ? (
          <div className="space-y-4 text-center py-2">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f2f8f4] text-[#5a8a6a] text-xl">
              <i className="fa-solid fa-envelope-circle-check" />
            </div>
            <div>
              <h4 className="text-base font-bold uppercase tracking-[0.1em] text-[#1c1713]">
                Check Your Inbox
              </h4>
              <p className="mt-1.5 text-xs text-[#5d534f] leading-relaxed">
                We've sent a secure password reset link to{' '}
                <strong className="text-[#1c1713]">{email}</strong>. Follow the link to choose a new password.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="w-full rounded-full bg-[#1c1713] py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b0875a] transition cursor-pointer"
            >
              Back to Sign In
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-xs text-[#5d534f] leading-relaxed">
              Enter the email address associated with your UrbanFit account. We'll send you a link to reset your password.
            </p>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#4d4541] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-[12px] border border-[#d9cdc4] bg-white px-3.5 py-2.5 text-xs font-medium text-[#1c1713] outline-none transition focus:border-[#b0875a]"
              />
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-full border border-[#d9cdc4] py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#4d4541] hover:bg-[#fffaf7] transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 rounded-full bg-[#1c1713] py-3 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#b0875a] transition cursor-pointer disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Send Reset Link'}
              </button>
            </div>
          </form>
        )}
      </div>
    </BaseModal>
  )
}
