import Link from 'next/link'
import Image from 'next/image'

export default function PackageSummaryCard({ order }) {
  return (
    <div className="grid gap-6 md:grid-cols-[1.3fr_0.7fr]">

      <div className="rounded-[24px] border border-[#efe4dc] bg-white p-6">
        <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#1c1713] mb-4">
          Package Contents ({order.items?.length} items)
        </h3>
        <div className="divide-y divide-[#efe4dc]">
          {order.items?.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3.5 py-3 first:pt-0 last:pb-0">
              <Image
                src={item.image}
                alt={item.title}
                width={56}
                height={64}
                className="h-16 w-14 rounded-[10px] object-cover bg-[#f7f2ee] shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-[#1c1713] truncate">{item.title}</p>
                <p className="text-[11px] text-[#8a807a]">
                  Qty {item.quantity} {item.selectedSize ? `· Size ${item.selectedSize}` : ''}
                </p>
                <p className="text-xs font-semibold text-[#1c1713]">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-[24px] border border-[#efe4dc] bg-white p-6">
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#1c1713] mb-3">
            Shipping Address
          </h3>
          <p className="text-xs font-bold text-[#1c1713]">{order.shippingAddress?.name}</p>
          <p className="mt-1 text-xs text-[#5d534f] leading-5">{order.shippingAddress?.address}</p>
          <p className="text-xs text-[#5d534f]">
            {order.shippingAddress?.city}, {order.shippingAddress?.state} — {order.shippingAddress?.pincode}
          </p>
        </div>

        <div className="rounded-[24px] border border-[#efe4dc] bg-[#fffaf7] p-5 text-center">
          <p className="text-xs font-bold text-[#1c1713]">Need delivery assistance?</p>
          <p className="mt-1 text-[11px] text-[#8a807a]">Contact our support team with your tracking ID.</p>
          <Link
            href="/contact"
            className="mt-3 inline-block rounded-full border border-[#1c1713] px-5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#1c1713] hover:bg-[#1c1713] hover:text-white transition"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  )
}
