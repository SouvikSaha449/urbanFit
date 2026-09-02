export default function TicketCard({ tkt }) {
  const isResolved = tkt.status === 'Resolved'
  const isInProgress = tkt.status === 'In Progress'

  return (
    <div className="rounded-[22px] border border-[#efe4dc] bg-white p-5 shadow-sm space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#efe4dc] pb-3">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-bold text-[#b0875a]">{tkt.id}</span>
          <span className="text-xs text-[#8a807a]">· {tkt.date}</span>
        </div>

        <span
          className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] ${
            isResolved
              ? 'bg-[#e8f3ec] text-[#3b724e]'
              : isInProgress
                ? 'bg-[#f7eee7] text-[#b0875a]'
                : 'bg-[#f1e8e2] text-[#8a807a]'
          }`}
        >
          {tkt.status}
        </span>
      </div>

      <div>
        <h4 className="text-sm font-bold text-[#1c1713]">{tkt.subject}</h4>
        <p className="text-xs text-[#8a807a] mt-0.5">
          Associated with: <strong>{tkt.orderId}</strong>
        </p>
      </div>

      <div className="rounded-[14px] bg-[#fffaf7] border border-[#efe4dc] p-3 text-xs text-[#4d4541]">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8a807a] mb-1">
          Latest Concierge Update
        </p>
        <p>{tkt.lastUpdate}</p>
      </div>
    </div>
  )
}
