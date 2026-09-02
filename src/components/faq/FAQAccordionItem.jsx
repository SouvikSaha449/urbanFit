export default function FAQAccordionItem({ faq, isOpen, onToggle }) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-[#efe4dc] bg-white transition">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between p-5 text-left transition hover:bg-[#fffaf7]"
      >
        <span className="text-sm font-bold text-[#1c1713] pr-4">{faq.q}</span>
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs transition-transform ${
            isOpen ? 'bg-[#b0875a] text-white rotate-180' : 'bg-[#f1e8e2] text-[#8a807a]'
          }`}
        >
          <i className="fa-solid fa-chevron-down" />
        </span>
      </button>

      {isOpen && (
        <div className="border-t border-[#efe4dc] bg-[#fffaf7] p-5 text-xs leading-6 text-[#4d4541] animate-in fade-in duration-200">
          <p>{faq.a}</p>
          <span className="mt-3 inline-block rounded-full bg-[#f1e8e2] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#8a807a]">
            {faq.category}
          </span>
        </div>
      )}
    </div>
  )
}
