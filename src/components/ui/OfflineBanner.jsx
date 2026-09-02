import { useOnlineStatus } from '../../hooks/useOnlineStatus'

/**
 * OfflineBanner — Real-time connection drop warning badge
 */
export default function OfflineBanner() {
  const isOnline = useOnlineStatus()

  if (isOnline) return null

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[9999] flex items-center gap-2.5 rounded-full border border-[#f5c7be] bg-[#1c1713] px-5 py-2.5 text-xs font-bold text-white shadow-2xl animate-in slide-in-from-bottom duration-300">
      <span className="h-2 w-2 rounded-full bg-[#a65f42] animate-ping" />
      <span>You are currently offline. Viewing cached content.</span>
    </div>
  )
}
