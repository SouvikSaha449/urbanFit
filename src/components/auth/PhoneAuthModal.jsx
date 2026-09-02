import { useState, useEffect } from 'react'
import BaseModal from '../ui/BaseModal'
import { useToast } from '../../contexts/ToastContext'
import { initPhoneRecaptcha, sendPhoneOtp, verifyPhoneOtp, getFirebaseAuthErrorMessage } from '../../utils/firebaseAuth'

export default function PhoneAuthModal({ isOpen, onClose, onSuccess }) {
  const { addToast } = useToast()
  const [phoneNumber, setPhoneNumber] = useState('')
  const [countryCode, setCountryCode] = useState('+91')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState('phone') // 'phone' | 'otp'
  const [confirmationResult, setConfirmationResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [resendCountdown, setResendCountdown] = useState(0)

  useEffect(() => {
    let timer
    if (resendCountdown > 0) {
      timer = setTimeout(() => setResendCountdown((prev) => prev - 1), 1000)
    }
    return () => clearTimeout(timer)
  }, [resendCountdown])

  // Reset when modal closes
  function handleClose() {
    setPhoneNumber('')
    setOtp('')
    setStep('phone')
    setConfirmationResult(null)
    setLoading(false)
    onClose()
  }

  async function handleSendOtp(e) {
    if (e) e.preventDefault()
    const cleanNumber = phoneNumber.replace(/\D/g, '')
    if (cleanNumber.length < 10) {
      addToast({ message: 'Please enter a valid 10-digit mobile number.', type: 'error' })
      return
    }

    const fullPhoneNumber = `${countryCode}${cleanNumber}`
    setLoading(true)

    try {
      const verifier = initPhoneRecaptcha('phone-recaptcha-container')
      const confirmation = await sendPhoneOtp(fullPhoneNumber, verifier)
      setConfirmationResult(confirmation)
      setStep('otp')
      setResendCountdown(30)
      addToast({
        message: `OTP sent to ${fullPhoneNumber}`,
        type: 'success',
      })
    } catch (err) {
      console.error('Phone Auth Error:', err)
      addToast({ message: getFirebaseAuthErrorMessage(err), type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  async function handleVerifyOtp(e) {
    e.preventDefault()
    if (!otp.trim() || otp.trim().length < 6) {
      addToast({ message: 'Please enter the 6-digit OTP code.', type: 'error' })
      return
    }

    if (!confirmationResult) {
      addToast({ message: 'Session expired. Please request a new OTP.', type: 'error' })
      setStep('phone')
      return
    }

    setLoading(true)

    try {
      const firebaseUser = await verifyPhoneOtp(confirmationResult, otp.trim())
      addToast({ message: 'Signed in successfully via Mobile OTP! 🎉', type: 'success' })
      onSuccess?.({
        email: firebaseUser.email || `${firebaseUser.phoneNumber}@urbanfit.user`,
        name: firebaseUser.displayName || `Member ${firebaseUser.phoneNumber?.slice(-4) || ''}`,
        phone: firebaseUser.phoneNumber || `${countryCode}${phoneNumber}`,
        uid: firebaseUser.uid,
      })
      handleClose()
    } catch (err) {
      console.error('OTP Verification Error:', err)
      addToast({ message: getFirebaseAuthErrorMessage(err), type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <BaseModal isOpen={isOpen} onClose={handleClose} title="Sign In with Mobile OTP" size="sm">
      <div className="p-5 sm:p-6 text-left space-y-4">
        {/* Invisible ReCaptcha anchor */}
        <div id="phone-recaptcha-container" />

        {step === 'phone' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <p className="text-xs text-[#5d534f] leading-relaxed">
              Enter your mobile number to receive a secure 6-digit one-time password (OTP).
            </p>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#4d4541] mb-1.5">
                Mobile Number
              </label>
              <div className="flex gap-2">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="rounded-[12px] border border-[#d9cdc4] bg-white px-2.5 py-2.5 text-xs font-semibold text-[#1c1713] outline-none"
                >
                  <option value="+91">🇮🇳 +91</option>
                  <option value="+1">🇺🇸 +1</option>
                  <option value="+44">🇬🇧 +44</option>
                  <option value="+971">🇦🇪 +971</option>
                </select>
                <input
                  type="tel"
                  inputMode="numeric"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="98765 43210"
                  className="flex-1 rounded-[12px] border border-[#d9cdc4] bg-white px-3.5 py-2.5 text-xs font-medium text-[#1c1713] outline-none transition focus:border-[#b0875a]"
                />
              </div>
              <p className="mt-1.5 text-[10px] text-[#8a807a]">
                💡 Tip for testing: Use your test number (e.g. <span className="font-mono font-semibold">+91 98765 43210</span>)
              </p>
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 rounded-full border border-[#d9cdc4] py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#4d4541] hover:bg-[#fffaf7] transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || phoneNumber.length < 10}
                className="flex-1 rounded-full bg-[#1c1713] py-3 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#b0875a] transition cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <i className="fa-solid fa-circle-notch animate-spin text-xs" />
                ) : (
                  <span>Send OTP</span>
                )}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <span className="text-xs text-[#5d534f] leading-relaxed">
                Enter the 6-digit OTP sent to{' '}
                <strong className="text-[#1c1713]">{countryCode} {phoneNumber}</strong>
              </span>
              <button
                type="button"
                onClick={() => setStep('phone')}
                className="ml-2 text-[11px] font-bold text-[#b0875a] hover:underline"
              >
                Change
              </button>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#4d4541] mb-1.5">
                Verification Code (OTP)
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                autoFocus
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="123456"
                className="w-full text-center tracking-[0.4em] font-mono text-lg rounded-[12px] border border-[#d9cdc4] bg-white px-3.5 py-3 font-bold text-[#1c1713] outline-none transition focus:border-[#b0875a]"
              />
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-[#8a807a]">Didn't receive code?</span>
              {resendCountdown > 0 ? (
                <span className="text-xs font-medium text-[#8a807a]">Resend in {resendCountdown}s</span>
              ) : (
                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={loading}
                  className="font-bold text-[#b0875a] hover:underline cursor-pointer"
                >
                  Resend OTP
                </button>
              )}
            </div>

            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setStep('phone')}
                className="flex-1 rounded-full border border-[#d9cdc4] py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#4d4541] hover:bg-[#fffaf7] transition cursor-pointer"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading || otp.length < 6}
                className="flex-1 rounded-full bg-[#1c1713] py-3 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#b0875a] transition cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <i className="fa-solid fa-circle-notch animate-spin text-xs" />
                ) : (
                  <span>Verify & Sign In</span>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </BaseModal>
  )
}
