import { useState } from 'react'
import { loginWithGoogle, getFirebaseAuthErrorMessage } from '../../utils/firebaseAuth'
import { useToast } from '../../contexts/ToastContext'

/**
 * SocialAuthButtons — Reusable 1-Tap Google & Phone OTP authentication row
 */
export default function SocialAuthButtons({ onSelectProvider, onOpenPhoneAuth }) {
  const { addToast } = useToast()
  const [googleLoading, setGoogleLoading] = useState(false)

  async function handleGoogleSignIn() {
    setGoogleLoading(true)
    try {
      const firebaseUser = await loginWithGoogle()
      addToast({
        message: `Welcome ${firebaseUser.displayName || 'to UrbanFit'}! 🎉`,
        type: 'success',
      })
      onSelectProvider?.('Google', {
        name: firebaseUser.displayName || 'Google Member',
        email: firebaseUser.email,
        photoURL: firebaseUser.photoURL,
        uid: firebaseUser.uid,
      })
    } catch (err) {
      console.error('Google Sign-In Error:', err)
      if (err.code !== 'auth/popup-closed-by-user') {
        addToast({ message: getFirebaseAuthErrorMessage(err), type: 'error' })
      }
    } finally {
      setGoogleLoading(false)
    }
  }

  return (
    <div className="space-y-4 pt-1">
      <div className="relative flex items-center justify-center">
        <div className="w-full border-t border-[#efe4dc]" />
        <span className="absolute bg-[#fffaf7] px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a]">
          Or continue with
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 pt-1">
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={googleLoading}
          className="flex items-center justify-center gap-2 rounded-[14px] border border-[#d9cdc4] bg-white py-2.5 px-3 text-xs font-semibold text-[#1c1713] hover:border-[#1c1713] hover:bg-[#fffdfb] transition cursor-pointer shadow-2xs disabled:opacity-60"
        >
          {googleLoading ? (
            <i className="fa-solid fa-circle-notch animate-spin text-xs text-[#ea4335]" />
          ) : (
            <i className="fa-brands fa-google text-xs text-[#ea4335]" />
          )}
          <span>Google</span>
        </button>

        <button
          type="button"
          onClick={onOpenPhoneAuth}
          className="flex items-center justify-center gap-2 rounded-[14px] border border-[#d9cdc4] bg-white py-2.5 px-3 text-xs font-semibold text-[#1c1713] hover:border-[#1c1713] hover:bg-[#fffdfb] transition cursor-pointer shadow-2xs"
        >
          <i className="fa-solid fa-mobile-screen-button text-xs text-[#1c1713]" />
          <span>Phone OTP</span>
        </button>
      </div>
    </div>
  )
}
