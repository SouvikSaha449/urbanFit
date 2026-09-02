export default function PaymentMethodCard({
  method,
  onSetDefault,
  onDelete
}) {
  const isCard = method.type === 'Card'

  return (
    <div
      className={`relative rounded-[24px] border p-5 transition ${
        method.isDefault ? 'border-[#b0875a] bg-[#fffdf9]' : 'border-[#efe4dc] bg-white'
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f1e8e2] text-sm text-[#b0875a]">
            <i className={`fa-solid ${isCard ? 'fa-credit-card' : 'fa-mobile-screen'}`} />
          </span>
          <div>
            <p className="text-xs font-bold text-[#1c1713]">{method.provider}</p>
            <p className="text-[10px] uppercase tracking-[0.1em] text-[#8a807a]">{method.type}</p>
          </div>
        </div>

        {method.isDefault && (
          <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#b0875a]">
            <i className="fa-solid fa-circle-check text-[11px]" />
            Default
          </span>
        )}
      </div>

      {isCard ? (
        <div className="space-y-1">
          <p className="text-sm font-mono font-bold tracking-widest text-[#1c1713]">
            •••• •••• •••• {method.last4}
          </p>
          <div className="flex justify-between text-xs text-[#5d534f] pt-1">
            <span>{method.holderName}</span>
            <span>Exp: {method.expiry}</span>
          </div>
        </div>
      ) : (
        <div className="space-y-1">
          <p className="text-xs font-mono font-bold text-[#1c1713]">{method.upiId}</p>
          <p className="text-[11px] text-[#5d534f]">Verified VPA Handle</p>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-[#efe4dc] pt-3 text-xs">
        {!method.isDefault ? (
          <button
            type="button"
            onClick={() => onSetDefault(method.id)}
            className="font-semibold text-[#b0875a] hover:underline uppercase text-[10px] tracking-[0.1em]"
          >
            Set as Default
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={() => onDelete(method.id)}
          className="font-semibold text-[#8a807a] hover:text-[#a65f42] uppercase text-[10px] tracking-[0.1em]"
        >
          Remove
        </button>
      </div>
    </div>
  )
}
