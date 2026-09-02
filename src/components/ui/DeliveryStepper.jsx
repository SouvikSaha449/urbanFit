/**
 * DeliveryStepper — Standardized Order Milestone Progress Tracker
 *
 * @param {'Confirmed'|'Packed'|'In Transit'|'Out for Delivery'|'Delivered'} status
 * @param {'compact'|'detailed'} [variant='compact']
 */
export const STAGES = [
  { id: 'Confirmed', label: 'Confirmed', icon: 'fa-circle-check' },
  { id: 'Packed', label: 'Packed', icon: 'fa-box' },
  { id: 'In Transit', label: 'In Transit', icon: 'fa-truck-fast' },
  { id: 'Out for Delivery', label: 'Out for Delivery', icon: 'fa-motorcycle' },
  { id: 'Delivered', label: 'Delivered', icon: 'fa-house-circle-check' },
]

export default function DeliveryStepper({ status = 'Confirmed', variant = 'compact' }) {
  const stageMap = {
    Confirmed: 0,
    Packed: 1,
    'In Transit': 2,
    'Out for Delivery': 3,
    Delivered: 4,
  }

  const curIdx = stageMap[status] ?? 0
  const pct = curIdx === 0 ? 0 : (curIdx / (STAGES.length - 1)) * 100

  return (
    <div className="w-full py-3">
      <div className="relative">
        {/* Background track */}
        <div className="absolute top-[13px] left-[5%] right-[5%] h-0.5 bg-[#efe4dc] rounded-full" />

        {/* Filled active track */}
        <div
          className="absolute top-[13px] left-[5%] h-0.5 bg-[#b0875a] rounded-full transition-all duration-500"
          style={{ width: `${pct * 0.9}%` }}
        />

        {/* Milestone Nodes */}
        <div className="relative flex justify-between px-[5%]">
          {STAGES.map((s, i) => {
            const done = i < curIdx
            const current = i === curIdx
            const pending = i > curIdx

            return (
              <div key={s.id} className="flex flex-col items-center gap-1.5">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full border-2 transition-all ${
                    current
                      ? 'border-[#b0875a] bg-[#b0875a] text-white shadow-[0_0_0_4px_rgba(176,135,90,0.2)]'
                      : done
                        ? 'border-[#b0875a] bg-[#b0875a] text-white'
                        : 'border-[#d9cdc4] bg-white text-[#c0b5ad]'
                  }`}
                >
                  {done ? (
                    <i className="fa-solid fa-check text-[9px]" />
                  ) : (
                    <i className={`fa-solid ${s.icon} text-[9px]`} />
                  )}
                </div>

                <span
                  className={`text-[9px] font-bold text-center leading-tight max-w-[56px] uppercase tracking-wider ${
                    current
                      ? 'text-[#1c1713]'
                      : pending
                        ? 'text-[#c0b5ad]'
                        : 'text-[#4d4541]'
                  }`}
                >
                  {s.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
