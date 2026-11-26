import { useState } from 'react'
import { useToast } from '@/contexts/ToastContext'
import { updateUserPassword, getFirebaseAuthErrorMessage } from '@/utils/firebaseAuth'
import FormInput from '@/components/ui/FormInput'
import Button from '@/components/ui/Button'

export default function ChangePasswordSection() {
  const { addToast } = useToast()
  const [passwordForm, setPasswordForm] = useState({ current: '', next: '', confirm: '' })
  const [updatingPassword, setUpdatingPassword] = useState(false)

  async function handleUpdatePassword(e) {
    e.preventDefault()
    if (!passwordForm.current || !passwordForm.next || !passwordForm.confirm) {
      addToast({ message: 'Please complete all password fields', type: 'error' })
      return
    }
    if (passwordForm.next !== passwordForm.confirm) {
      addToast({ message: 'New password and confirmation do not match', type: 'error' })
      return
    }
    if (passwordForm.next.length < 6) {
      addToast({ message: 'Password must be at least 6 characters long', type: 'error' })
      return
    }

    setUpdatingPassword(true)
    try {
      await updateUserPassword(passwordForm.current, passwordForm.next)
      addToast({ message: 'Firebase password updated successfully! 🔒', type: 'success' })
      setPasswordForm({ current: '', next: '', confirm: '' })
    } catch (err) {
      console.error('Password change error:', err)
      addToast({ message: getFirebaseAuthErrorMessage(err), type: 'error' })
    } finally {
      setUpdatingPassword(false)
    }
  }

  return (
    <div className="rounded-[24px] border border-[#efe4dc] bg-white p-6 sm:p-8 space-y-5">
      <div>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">
          Password Security
        </span>
        <h3 className="mt-1 text-base font-bold uppercase tracking-wide text-[#1c1713]">
          Change Password
        </h3>
        <p className="text-xs text-[#8a807a] mt-0.5">
          Update your account password in Firebase Authentication.
        </p>
      </div>

      <form onSubmit={handleUpdatePassword} className="space-y-4 max-w-md">
        <FormInput
          type="password"
          label="Current Password"
          prefixIcon="fa-key"
          value={passwordForm.current}
          onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
          required
        />

        <FormInput
          type="password"
          label="New Password"
          prefixIcon="fa-lock"
          helperText="Minimum 6 characters."
          value={passwordForm.next}
          onChange={(e) => setPasswordForm({ ...passwordForm, next: e.target.value })}
          required
        />

        <FormInput
          type="password"
          label="Confirm New Password"
          prefixIcon="fa-lock"
          value={passwordForm.confirm}
          onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
          required
        />

        <Button type="submit" disabled={updatingPassword}>
          {updatingPassword ? 'Updating in Firebase...' : 'Update Password'}
        </Button>
      </form>
    </div>
  )
}
