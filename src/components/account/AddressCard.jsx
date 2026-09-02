export default function AddressCard({ addr, onSetDefault, onDelete }) {
  return (
    <div
      className={`relative rounded-[22px] border p-5 transition ${
        addr.isDefault ? 'border-[#b0875a] bg-[#fffdf9]' : 'border-[#efe4dc] bg-white'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="flex items-center gap-1.5 rounded-full bg-[#f1e8e2] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#1c1713]">
          <i className={`fa-solid ${addr.type === 'Work' ? 'fa-briefcase' : 'fa-house'} text-[10px]`} />
          {addr.type}
        </span>

        {addr.isDefault && (
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#b0875a] flex items-center gap-1">
            <i className="fa-solid fa-circle-check text-[11px]" />
            Default Address
          </span>
        )}
      </div>

      <h4 className="text-sm font-bold text-[#1c1713]">{addr.name}</h4>
      <p className="mt-1 text-xs text-[#5d534f] leading-5">{addr.address}</p>
      <p className="text-xs text-[#5d534f]">
        {addr.city}, {addr.state} — <strong>{addr.pincode}</strong>
      </p>
      <p className="mt-2 text-xs font-semibold text-[#8a807a]">
        Phone: <span className="text-[#1c1713]">{addr.phone}</span>
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-[#efe4dc] pt-3 text-xs">
        {!addr.isDefault ? (
          <button
            type="button"
            onClick={() => onSetDefault(addr.id)}
            className="font-semibold text-[#b0875a] hover:underline uppercase text-[10px] tracking-[0.1em]"
          >
            Make Default
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={() => onDelete(addr.id)}
          className="font-semibold text-[#8a807a] hover:text-[#a65f42] uppercase text-[10px] tracking-[0.1em]"
        >
          Delete
        </button>
      </div>
    </div>
  )
}
