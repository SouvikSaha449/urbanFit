import { useState } from 'react'
import Image from 'next/image'
import { useOrders } from '@/contexts/OrdersContext'
import { useToast } from '@/contexts/ToastContext'

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80'
]

export default function ProfileTab() {
  const { profile, updateProfile } = useOrders()
  const { addToast } = useToast()
  const [formData, setFormData] = useState({
    name: profile?.name || '',
    email: profile?.email || '',
    phone: profile?.phone || '',
    gender: profile?.gender || 'Female',
    birthday: profile?.birthday || '1998-04-16',
    avatarUrl: profile?.avatarUrl || ''
  })

  function handleSubmit(e) {
    e.preventDefault()
    updateProfile(formData)
    addToast({
      message: 'Personal details and avatar updated',
      type: 'success'
    })
  }

  return (
    <div className="space-y-4 sm:space-y-6">

      <div className="rounded-[20px] sm:rounded-[24px] border border-[#efe4dc] bg-gradient-to-br from-[#1c1713] to-[#2d241f] p-5 sm:p-6 text-white shadow-lg">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5">

          <div className="relative shrink-0">
            {formData.avatarUrl ? (
              <Image
                src={formData.avatarUrl}
                alt={formData.name || 'User avatar'}
                width={80}
                height={80}
                unoptimized
                className="h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover ring-4 ring-[#b0875a]/30 shadow-md"
              />
            ) : (
              <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#b0875a] text-xl sm:text-2xl font-bold text-white ring-4 ring-white/10 shadow-md">
                {formData.name ? formData.name.charAt(0).toUpperCase() : 'U'}
              </div>
            )}
          </div>

          <div className="text-center sm:text-left flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h3 className="text-lg sm:text-xl font-bold uppercase tracking-[0.08em] sm:tracking-[0.1em] text-[#f5f0ea] truncate">
                {formData.name || 'Valued Shopper'}
              </h3>
              <span className="rounded-full bg-[#b0875a] px-2 sm:px-2.5 py-0.5 text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.12em] text-white">
                {profile?.tier || 'Gold Edition'}
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-[#d9cdc4] mt-0.5 truncate">{formData.email}</p>
            <p className="text-[10px] sm:text-[11px] text-[#8a807a] mt-1">Verified UrbanFit Customer · Member since {profile?.joinedDate || '2026'}</p>
          </div>
        </div>

        <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-white/10">
          <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] text-[#b0875a] mb-2 text-center sm:text-left">
            Choose Avatar Portrait
          </p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2.5 sm:gap-3">
            {AVATAR_PRESETS.map((url, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setFormData((p) => ({ ...p, avatarUrl: url }))}
                className={`h-9 w-9 sm:h-10 sm:w-10 rounded-full overflow-hidden border-2 transition shrink-0 ${
                  formData.avatarUrl === url ? 'border-[#b0875a] scale-110' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <Image src={url} alt={`Avatar ${idx}`} width={40} height={40} className="h-full w-full object-cover" />
              </button>
            ))}
            <button
              type="button"
              onClick={() => setFormData((p) => ({ ...p, avatarUrl: '' }))}
              className={`h-9 w-9 sm:h-10 sm:w-10 rounded-full border-2 flex items-center justify-center text-[11px] sm:text-xs font-bold transition shrink-0 ${
                !formData.avatarUrl ? 'border-[#b0875a] bg-[#b0875a] text-white' : 'border-white/20 text-[#a99d95] hover:text-white'
              }`}
            >
              Initials
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-[20px] sm:rounded-[24px] border border-[#efe4dc] bg-white p-5 sm:p-6 md:p-8">
        <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#1c1713] mb-4 sm:mb-6">
          Personal Information
        </h3>

        <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4 max-w-xl text-xs">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
              className="w-full rounded-lg border border-[#d9cdc4] bg-[#fffaf7] px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a] focus:bg-white"
            />
          </div>

          <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                className="w-full rounded-lg border border-[#d9cdc4] bg-[#fffaf7] px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1">
                Phone Number
              </label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                className="w-full rounded-lg border border-[#d9cdc4] bg-[#fffaf7] px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1">
                Date of Birth <span className="text-[#a99d95] normal-case">(for birthday voucher)</span>
              </label>
              <input
                type="date"
                value={formData.birthday}
                onChange={(e) => setFormData((p) => ({ ...p, birthday: e.target.value }))}
                className="w-full rounded-lg border border-[#d9cdc4] bg-[#fffaf7] px-3.5 py-2.5 text-xs text-[#1c1713] outline-none focus:border-[#b0875a] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a] mb-1">
                Gender
              </label>
              <div className="flex gap-3 pt-1.5 sm:pt-2">
                {['Female', 'Male', 'Other'].map((g) => (
                  <label key={g} className="flex items-center gap-1.5 cursor-pointer text-xs text-[#4d4541]">
                    <input
                      type="radio"
                      name="gender"
                      value={g}
                      checked={formData.gender === g}
                      onChange={() => setFormData((p) => ({ ...p, gender: g }))}
                      className="accent-[#b0875a]"
                    />
                    <span>{g}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto rounded-full bg-[#1c1713] px-7 py-3 text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-white hover:bg-[#b0875a] transition mt-3 shadow-xs"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  )
}
