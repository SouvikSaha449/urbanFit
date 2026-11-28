'use client'

import { useState } from 'react'
import { useSearchParams, usePathname, useRouter } from 'next/navigation'
import PageShell from '@/components/ui/PageShell'
import PageHeaderNav from '@/components/ui/PageHeaderNav'
import AuthEditorialBanner from '@/components/auth/AuthEditorialBanner'
import AuthTabs from '@/components/auth/AuthTabs'
import LoginForm from '@/components/auth/LoginForm'
import SignupForm from '@/components/auth/SignupForm'
import ForgotPasswordModal from '@/components/auth/ForgotPasswordModal'

export default function AuthPage() {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()

  const modeParam = searchParams.get('mode')
  const mode =
    modeParam === 'signup' || modeParam === 'login'
      ? modeParam
      : pathname === '/signup'
        ? 'signup'
        : 'login'
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')

  function handleSwitchMode(nextMode) {
    const newParams = new URLSearchParams(searchParams.toString())
    newParams.set('mode', nextMode)
    router.replace(`${pathname}?${newParams.toString()}`)
  }

  function handleOpenForgot(email = '') {
    setForgotEmail(email)
    setForgotPasswordOpen(true)
  }

  return (
    <PageShell maxWidth="max-w-5xl" py="py-6 sm:py-8 lg:py-12">

      <div className="max-w-md lg:max-w-full mx-auto">
        <PageHeaderNav
          backTo="/"
          backLabel="Back to Shop"
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: mode === 'signup' ? 'Create Account' : 'Sign In' },
          ]}
        />
      </div>

      <div className="mt-4 mx-auto max-w-md sm:max-w-[490px] lg:max-w-none grid grid-cols-1 lg:grid-cols-12 rounded-[24px] sm:rounded-[28px] border border-[#efe4dc] bg-[#fffaf7] overflow-hidden shadow-sm">

        <AuthEditorialBanner />

        <div className="lg:col-span-7 xl:col-span-7 p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center">
          <div className="w-full max-w-[400px] mx-auto">
            <AuthTabs mode={mode} onChangeMode={handleSwitchMode} />

            <div className="text-left mb-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">
                {mode === 'signup' ? 'Join UrbanFit' : 'Welcome Back'}
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.06em] text-[#1c1713]">
                {mode === 'signup' ? 'Create Your Account' : 'Sign In to UrbanFit'}
              </h1>
            </div>

            {mode === 'login' ? (
              <LoginForm
                onForgotPassword={handleOpenForgot}
                onSwitchToSignup={() => handleSwitchMode('signup')}
              />
            ) : (
              <SignupForm onSwitchToLogin={() => handleSwitchMode('login')} />
            )}
          </div>
        </div>
      </div>

      <ForgotPasswordModal
        isOpen={forgotPasswordOpen}
        onClose={() => setForgotPasswordOpen(false)}
        initialEmail={forgotEmail}
      />
    </PageShell>
  )
}
