import { useState } from 'react'
import { useOrders } from '../../contexts/OrdersContext'
import { useToast } from '../../contexts/ToastContext'

export default function PreferencesTab() {
  const { profile, updateSizePreferences, updateNotifications } = useOrders()
  const { addToast } = useToast()

  const [sizes, setSizes] = useState(
    profile?.sizePreferences || {
      top: 'M',
      bottom: '30',
      shoe: 'UK 6',
      fit: 'Relaxed Tailored'
    }
  )

  const [notifs, setNotifs] = useState(
    profile?.notifications || {
      emailReceipts: true,
      smsAlerts: true,
      whatsappUpdates: true,
      promotions: false
    }
  )

  function handleSaveSizes(e) {
    e.preventDefault()
    updateSizePreferences(sizes)
    addToast({ message: 'Size and fit profile updated', type: 'success' })
  }

  function handleToggleNotif(key) {
    const updated = { ...notifs, [key]: !notifs[key] }
    setNotifs(updated)
    updateNotifications(updated)
    addToast({ message: 'Notification preferences saved', type: 'success' })
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Sizing Profile */}
      <div className="rounded-[20px] sm:rounded-[24px] border border-[#efe4dc] bg-white p-5 sm:p-6 md:p-8 space-y-4 sm:space-y-5">
        <div>
          <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-[#b0875a]">Smart Fit Profiler</span>
          <h3 className="mt-1 text-sm sm:text-base font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#1c1713]">
            My Size &amp; Measurements
          </h3>
          <p className="text-[11px] sm:text-xs text-[#8a807a] mt-0.5">
            Setting your preferred sizes helps us highlight the best fits across our catalog.
          </p>
        </div>

        <form onSubmit={handleSaveSizes} className="space-y-3.5 sm:space-y-4 max-w-xl text-xs">
          <div className="grid gap-3 grid-cols-1 sm:grid-cols-3">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1">
                Tops / Shirts
              </label>
              <select
                value={sizes.top}
                onChange={(e) => setSizes((p) => ({ ...p, top: e.target.value }))}
                className="w-full rounded-lg border border-[#d9cdc4] bg-[#fffaf7] px-3 py-2 text-xs text-[#1c1713] outline-none focus:border-[#b0875a]"
              >
                {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1">
                Trousers / Denims
              </label>
              <select
                value={sizes.bottom}
                onChange={(e) => setSizes((p) => ({ ...p, bottom: e.target.value }))}
                className="w-full rounded-lg border border-[#d9cdc4] bg-[#fffaf7] px-3 py-2 text-xs text-[#1c1713] outline-none focus:border-[#b0875a]"
              >
                {['26', '28', '30', '32', '34', '36', '38'].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1">
                Footwear
              </label>
              <select
                value={sizes.shoe}
                onChange={(e) => setSizes((p) => ({ ...p, shoe: e.target.value }))}
                className="w-full rounded-lg border border-[#d9cdc4] bg-[#fffaf7] px-3 py-2 text-xs text-[#1c1713] outline-none focus:border-[#b0875a]"
              >
                {['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1.5">
              Fit Preference
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {['Slim Fit', 'Regular Drape', 'Relaxed Tailored', 'Oversized'].map((fit) => (
                <button
                  key={fit}
                  type="button"
                  onClick={() => setSizes((p) => ({ ...p, fit }))}
                  className={`rounded-full border py-2 px-2.5 sm:px-3 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.08em] sm:tracking-[0.1em] transition text-center ${
                    sizes.fit === fit
                      ? 'border-[#1c1713] bg-[#1c1713] text-white'
                      : 'border-[#d9cdc4] bg-[#fffaf7] text-[#4d4541] hover:border-[#b0875a]'
                  }`}
                >
                  {fit}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto rounded-full bg-[#1c1713] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#b0875a] transition mt-2 shadow-xs"
          >
            Save Fit Preferences
          </button>
        </form>
      </div>

      {/* Notifications & Communications */}
      <div className="rounded-[20px] sm:rounded-[24px] border border-[#efe4dc] bg-white p-5 sm:p-6 md:p-8 space-y-4">
        <div>
          <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#1c1713]">
            Communication Channels
          </h3>
          <p className="text-[11px] sm:text-xs text-[#8a807a] mt-0.5">
            Control how and when you receive order updates and seasonal announcements.
          </p>
        </div>

        <div className="divide-y divide-[#efe4dc] text-xs">
          {[
            {
              key: 'emailReceipts',
              title: 'Email Order Invoices & Receipts',
              desc: 'Receive digital tax invoices and dispatch confirmations.'
            },
            {
              key: 'smsAlerts',
              title: 'SMS Milestone Alerts',
              desc: 'Get real-time SMS updates when your package is out for delivery.'
            },
            {
              key: 'whatsappUpdates',
              title: 'WhatsApp Concierge & Tracking',
              desc: 'Direct order status updates and return requests via WhatsApp.'
            },
            {
              key: 'promotions',
              title: 'Exclusive Member Previews',
              desc: 'Early notification for upcoming private sales and limited capsules.'
            }
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0">
              <div className="min-w-0 pr-2">
                <p className="font-bold text-[#1c1713] text-xs truncate">{item.title}</p>
                <p className="text-[#8a807a] mt-0.5 text-[10px] sm:text-[11px] leading-4 line-clamp-2">{item.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => handleToggleNotif(item.key)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  notifs[item.key] ? 'bg-[#5a8a6a]' : 'bg-[#d9cdc4]'
                }`}
                role="switch"
                aria-checked={notifs[item.key]}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    notifs[item.key] ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
