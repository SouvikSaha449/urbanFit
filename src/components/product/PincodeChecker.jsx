import { useState } from 'react'

const PIN_STORAGE_KEY = 'urbanfit-pincode'

export default function PincodeChecker() {
  const [pincode, setPincode] = useState(() => {
    try {
      return window.sessionStorage.getItem(PIN_STORAGE_KEY) || ''
    } catch {
      return ''
    }
  })
  const [checked, setChecked] = useState(() => Boolean(pincode && pincode.length === 6))
  const [error, setError] = useState('')

  // Calculate estimated delivery date: 3-4 days from today
  const deliveryDate = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short'
  })

  function handleCheck(e) {
    e?.preventDefault()
    const cleanPin = pincode.replace(/\D/g, '').slice(0, 6)

    if (cleanPin.length !== 6) {
      setError('Please enter a valid 6-digit PIN code')
      setChecked(false)
      return
    }

    setError('')
    setChecked(true)
    try {
      window.sessionStorage.setItem(PIN_STORAGE_KEY, cleanPin)
    } catch {
      // ignore
    }
  }

  function handleReset() {
    setChecked(false)
    setError('')
  }

  return (
    <div className="rounded-[18px] border border-[#efe4dc] bg-[#fffaf7] p-4 text-xs">
      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a807a]">
        <i className="fa-solid fa-location-dot text-[#b0875a]" />
        Delivery Options &amp; Services
      </div>

      {!checked ? (
        <form onSubmit={handleCheck} className="mt-3">
          <div className="flex gap-2">
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={pincode}
              onChange={(e) => {
                setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))
                setError('')
              }}
              placeholder="Enter 6-digit PIN code"
              className="flex-1 rounded-[10px] border border-[#d9cdc4] bg-white px-3 py-2 text-xs font-semibold tracking-wider text-[#1c1713] outline-none placeholder:text-[#8a807a] placeholder:font-normal placeholder:tracking-normal focus:border-[#b0875a]"
            />
            <button
              type="submit"
              className="rounded-[10px] bg-[#1c1713] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-[#b0875a]"
            >
              Check
            </button>
          </div>
          {error && <p className="mt-1.5 text-[11px] text-[#b56c51]">{error}</p>}
        </form>
      ) : (
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#1c1713]">
              <i className="fa-solid fa-circle-check text-[#5a8a6a]" />
              <span>Delivering to {pincode}</span>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#b0875a] hover:underline"
            >
              Change
            </button>
          </div>

          <div className="space-y-1.5 border-t border-[#efe4dc] pt-2 text-[11px] text-[#4d4541]">
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-truck text-[#b0875a]" />
              <span>
                Standard delivery by <strong className="text-[#1c1713]">{deliveryDate}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-money-bill-wave text-[#b0875a]" />
              <span>Cash on delivery available</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-rotate-left text-[#b0875a]" />
              <span>30-day hassle-free doorstep returns &amp; exchanges</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
