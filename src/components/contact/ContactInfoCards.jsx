export default function ContactInfoCards() {
  return (
    <div className="space-y-4">
      {/* WhatsApp Express Card */}
      <div className="rounded-[24px] border border-[#efe4dc] bg-[#eef7f0] p-6 space-y-3">
        <div className="flex items-center gap-2.5 text-[#2e683b]">
          <i className="fa-brands fa-whatsapp text-2xl" />
          <h3 className="font-bold text-sm uppercase tracking-[0.1em]">WhatsApp Live Support</h3>
        </div>
        <p className="text-xs text-[#3b724e] leading-5">
          Connect with our live customer concierge for instant sizing advice and order tracking.
        </p>
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#2e683b] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#23532e] transition"
        >
          Chat on WhatsApp <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" />
        </a>
      </div>

      {/* Operational Hours */}
      <div className="rounded-[24px] border border-[#efe4dc] bg-[#fffaf7] p-6 space-y-3 text-xs">
        <div className="flex items-center gap-2 text-[#b0875a]">
          <i className="fa-solid fa-clock text-base" />
          <h3 className="font-bold uppercase tracking-[0.1em] text-[#1c1713]">Support Hours</h3>
        </div>
        <div className="space-y-1.5 text-[#5d534f] leading-5">
          <p><strong>Monday – Saturday:</strong> 9:00 AM – 8:00 PM IST</p>
          <p><strong>Sunday:</strong> 10:00 AM – 5:00 PM IST</p>
        </div>
      </div>

      {/* Direct channels */}
      <div className="rounded-[24px] border border-[#efe4dc] bg-white p-6 space-y-3 text-xs">
        <h3 className="font-bold uppercase tracking-[0.1em] text-[#1c1713]">Direct Channels</h3>
        <div className="space-y-2 text-[#4d4541]">
          <p className="flex items-center gap-2">
            <i className="fa-solid fa-envelope text-[#b0875a]" />
            <span>support@urbanfit.in</span>
          </p>
          <p className="flex items-center gap-2">
            <i className="fa-solid fa-phone text-[#b0875a]" />
            <span>+91 80 4920 1820 (Toll Free)</span>
          </p>
          <p className="flex items-center gap-2">
            <i className="fa-solid fa-building text-[#b0875a]" />
            <span>Indiranagar, Bengaluru 560038, India</span>
          </p>
        </div>
      </div>
    </div>
  )
}
