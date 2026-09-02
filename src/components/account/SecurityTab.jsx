import { useState, useMemo } from 'react'
import { useToast } from '../../contexts/ToastContext'
import { auth } from '../../firebase'
import SecurityProviderStatus from './SecurityProviderStatus'
import ChangePasswordSection from './ChangePasswordSection'
import ActiveSessionsSection from './ActiveSessionsSection'

export default function SecurityTab() {
  const { addToast } = useToast()
  const currentUser = auth.currentUser

  // Detect real sign-in provider
  const providerInfo = useMemo(() => {
    if (!currentUser) {
      return {
        type: 'guest',
        label: 'Demo Member',
        icon: 'fa-solid fa-user text-[#b0875a]',
        detail: 'Local demo account session',
      }
    }

    const providerIds = currentUser.providerData.map((p) => p.providerId)

    if (providerIds.includes('google.com')) {
      return {
        type: 'google',
        label: 'Google Account',
        icon: 'fa-brands fa-google text-[#ea4335]',
        email: currentUser.email,
        detail: 'Signed in via Google OAuth 2.0 with automatic 2-Step Verification protection',
      }
    }
    if (providerIds.includes('phone') || currentUser.phoneNumber) {
      return {
        type: 'phone',
        label: 'Mobile Phone OTP',
        icon: 'fa-solid fa-mobile-screen text-[#1c1713]',
        detail: `Verified phone number: ${currentUser.phoneNumber || 'Registered mobile number'}`,
      }
    }
    return {
      type: 'password',
      label: 'Email & Password',
      icon: 'fa-solid fa-envelope text-[#b0875a]',
      email: currentUser.email,
      detail: 'Standard email login with Firebase password security',
    }
  }, [currentUser])

  // Detect current client device info
  const currentDeviceName = useMemo(() => {
    if (typeof window === 'undefined') return 'Current Browser'
    const ua = navigator.userAgent
    let browser = 'Browser'
    if (ua.includes('Chrome')) browser = 'Chrome'
    else if (ua.includes('Safari') && !ua.includes('Chrome')) browser = 'Safari'
    else if (ua.includes('Firefox')) browser = 'Firefox'
    else if (ua.includes('Edg')) browser = 'Edge'

    let os = 'Device'
    if (ua.includes('Windows')) os = 'Windows'
    else if (ua.includes('Macintosh')) os = 'macOS'
    else if (ua.includes('iPhone')) os = 'iPhone'
    else if (ua.includes('Android')) os = 'Android'

    return `${browser} on ${os}`
  }, [])

  const [devices, setDevices] = useState([
    {
      id: 1,
      name: currentDeviceName,
      location: 'Current Device',
      lastActive: 'Active Now',
      current: true,
      icon: 'fa-desktop',
    },
  ])

  function handleLogoutAll() {
    setDevices((prev) => prev.filter((d) => d.current))
    addToast({ message: 'Active session refreshed', type: 'info' })
  }

  return (
    <div className="space-y-6 sm:space-y-8 text-left">
      {/* 1. Account Provider & Security Status */}
      <SecurityProviderStatus providerInfo={providerInfo} />

      {/* 2. Password Security (Email & Password users) */}
      {providerInfo.type === 'password' && <ChangePasswordSection />}

      {/* 3. Active Sessions */}
      <ActiveSessionsSection devices={devices} onLogoutAll={handleLogoutAll} />
    </div>
  )
}
