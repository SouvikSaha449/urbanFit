import { useCart } from '../../contexts/CartContext'
import { useToast } from '../../contexts/ToastContext'
import BaseModal from '../ui/BaseModal'

export default function OrderDetailsModal({ order, isOpen, onClose }) {
  const { addToCart } = useCart()
  const { addToast } = useToast()

  if (!order) return null

  const isDelivered = order.status === 'Delivered'

  function handleReorderItem(item) {
    addToCart(item)
    addToast({
      message: `Added ${item.title} back to bag`,
      type: 'success',
      action: { label: 'View Bag', href: '/cart' }
    })
  }

  function handleCopyTracking() {
    navigator.clipboard?.writeText(order.trackingNumber)
    addToast({
      message: `AWB ${order.trackingNumber} copied to clipboard!`,
      type: 'info'
    })
  }

  function handleDownloadInvoice() {
    const printWindow = window.open('', '_blank', 'width=800,height=900')
    if (!printWindow) {
      addToast({
        message: 'Please allow popups to generate your printable invoice',
        type: 'error',
      })
      return
    }

    const itemsHtml = (order.items || [])
      .map(
        (item, index) => `
        <tr style="border-bottom: 1px solid #efe4dc;">
          <td style="padding: 10px 8px; font-size: 12px; color: #1c1713;">${index + 1}</td>
          <td style="padding: 10px 8px; font-size: 12px; font-weight: 600; color: #1c1713;">
            ${item.title}<br>
            <span style="font-size: 10px; color: #8a807a; font-weight: normal;">Size: ${item.selectedSize || 'M'} · Colour: ${item.selectedColor || 'Standard'}</span>
          </td>
          <td style="padding: 10px 8px; font-size: 12px; text-align: center; color: #1c1713;">${item.quantity}</td>
          <td style="padding: 10px 8px; font-size: 12px; text-align: right; color: #1c1713;">₹${Number(item.price).toLocaleString('en-IN')}</td>
          <td style="padding: 10px 8px; font-size: 12px; text-align: right; font-weight: 600; color: #1c1713;">₹${(item.price * item.quantity).toLocaleString('en-IN')}</td>
        </tr>`
      )
      .join('')

    const invoiceContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Tax Invoice - ${order.id} - UrbanFit</title>
        <style>
          body { font-family: 'Helvetica Neue', Arial, sans-serif; margin: 0; padding: 40px; color: #1c1713; background: #fff; }
          .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #1c1713; padding-bottom: 20px; margin-bottom: 24px; }
          .brand { font-size: 24px; font-weight: 900; letter-spacing: 2px; text-transform: uppercase; }
          .badge { font-size: 11px; text-transform: uppercase; font-weight: bold; background: #f5f0ea; padding: 4px 8px; border-radius: 4px; }
          .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 28px; }
          .info-block { font-size: 12px; line-height: 1.6; }
          .info-title { font-size: 10px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; color: #8a807a; margin-bottom: 6px; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
          th { font-size: 10px; text-transform: uppercase; letter-spacing: 1px; text-align: left; padding: 10px 8px; background: #fdfaf7; border-bottom: 2px solid #efe4dc; color: #5d534f; }
          .totals { width: 300px; margin-left: auto; font-size: 12px; }
          .totals-row { display: flex; justify-content: space-between; padding: 6px 0; color: #5d534f; }
          .totals-grand { border-top: 2px solid #1c1713; margin-top: 8px; padding-top: 10px; font-weight: bold; font-size: 14px; color: #1c1713; }
          .footer { margin-top: 40px; border-top: 1px solid #efe4dc; padding-top: 16px; font-size: 10px; color: #8a807a; text-align: center; }
          @media print { body { padding: 0; } }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="brand">URBAN FIT<span style="color: #b0875a;">.</span></div>
            <p style="font-size: 11px; color: #8a807a; margin: 4px 0 0 0;">Official Retail GST Tax Invoice</p>
            <p style="font-size: 10px; color: #8a807a; margin: 2px 0 0 0;">GSTIN: 07AAACU9821M1Z5 · CIN: U74999DL2024PTC10982</p>
          </div>
          <div style="text-align: right;">
            <div class="badge">Invoice #: INV-${order.id}</div>
            <p style="font-size: 11px; margin: 8px 0 0 0; font-weight: 600;">Order ID: ${order.id}</p>
            <p style="font-size: 11px; color: #8a807a; margin: 2px 0 0 0;">Date: ${order.date || new Date().toLocaleDateString('en-IN')}</p>
          </div>
        </div>

        <div class="grid">
          <div class="info-block">
            <div class="info-title">Billed & Shipped To:</div>
            <strong>${order.shippingAddress?.name || 'UrbanFit Member'}</strong><br>
            ${order.shippingAddress?.address || 'Shipping Address Provided'}<br>
            ${order.shippingAddress?.city || ''}, ${order.shippingAddress?.state || ''} — ${order.shippingAddress?.pincode || ''}<br>
            Phone: ${order.shippingAddress?.phone || 'N/A'}
          </div>
          <div class="info-block">
            <div class="info-title">Order Logistics & Payment:</div>
            <strong>Payment Method:</strong> ${order.paymentMethod || 'Online Payment'}<br>
            <strong>Courier Partner:</strong> ${order.courier || 'BlueDart Express'}<br>
            <strong>AWB Tracking #:</strong> ${order.trackingNumber || 'N/A'}<br>
            <strong>Status:</strong> ${order.status || 'Confirmed'}
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="width: 40px;">#</th>
              <th>Description</th>
              <th style="width: 60px; text-align: center;">Qty</th>
              <th style="width: 100px; text-align: right;">Price</th>
              <th style="width: 100px; text-align: right;">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>

        <div class="totals">
          <div class="totals-row">
            <span>Item Subtotal:</span>
            <span>₹${(order.subtotal || order.total).toLocaleString('en-IN')}</span>
          </div>
          ${
            order.discount > 0
              ? `<div class="totals-row" style="color: #3b724e;">
                  <span>Coupon Discount:</span>
                  <span>-₹${order.discount.toLocaleString('en-IN')}</span>
                </div>`
              : ''
          }
          <div class="totals-row">
            <span>Shipping & Handling:</span>
            <span>${order.deliveryFee === 0 ? 'FREE' : `₹${order.deliveryFee}`}</span>
          </div>
          <div class="totals-row">
            <span>GST Included (12%):</span>
            <span>₹${Math.round(order.total * 0.12).toLocaleString('en-IN')}</span>
          </div>
          <div class="totals-row totals-grand">
            <span>Total Paid:</span>
            <span>₹${order.total?.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div class="footer">
          <p>Thank you for choosing UrbanFit. For customer concierge inquiries, email support@urbanfit.in or call 1800-419-8722.</p>
          <p>This is a computer-generated tax invoice. No signature required.</p>
        </div>

        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 300);
          };
        </script>
      </body>
      </html>
    `

    printWindow.document.open()
    printWindow.document.write(invoiceContent)
    printWindow.document.close()
    addToast({
      message: `Tax Invoice for #${order.id} generated! 🖨️`,
      type: 'success',
    })
  }

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      subtitle={`Placed ${order.date} · via ${order.paymentMethod}`}
      title={`Order ${order.id} (${order.status})`}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        {/* Tracking info banner */}
        <div className="flex items-center justify-between rounded-[16px] bg-[#fffaf7] p-3.5 border border-[#efe4dc]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a807a]">
              Courier · {order.courier || 'BlueDart Express'}
            </p>
            <p className="mt-0.5 font-mono text-xs font-semibold text-[#1c1713]">
              AWB: {order.trackingNumber}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyTracking}
            className="flex items-center gap-1 rounded-full border border-[#d9cdc4] bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#1c1713] hover:border-[#b0875a] hover:text-[#b0875a] transition cursor-pointer"
          >
            <i className="fa-solid fa-copy text-[9px]" />
            <span>Copy AWB</span>
          </button>
        </div>

        {/* Item List */}
        <div className="space-y-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8a807a]">
            Purchased Items ({order.items?.length || 0})
          </p>
          <div className="space-y-2.5 max-h-52 overflow-y-auto no-scrollbar">
            {order.items?.map((item) => (
              <div
                key={item.id || item.cartKey}
                className="flex items-center justify-between rounded-[14px] border border-[#efe4dc] bg-[#fffaf7] p-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-12 w-10 rounded-[8px] object-cover bg-[#f5f1ee]"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-[#1c1713]">{item.title}</h4>
                    <p className="text-[10px] text-[#8a807a]">
                      Qty: {item.quantity} · Size: {item.selectedSize || 'M'} · Colour: {item.selectedColor || 'Standard'}
                    </p>
                    <p className="text-xs font-extrabold text-[#1c1713]">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleReorderItem(item)}
                  className="rounded-full border border-[#d9cdc4] bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#1c1713] hover:border-[#b0875a] hover:text-[#b0875a] transition cursor-pointer shrink-0"
                >
                  Buy Again
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Grid: Delivery Address + Price Breakdown */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Shipping Address */}
          <div className="rounded-[16px] border border-[#efe4dc] bg-[#fffaf7] p-3.5 space-y-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#8a807a] mb-1">
              Shipping Destination
            </p>
            <p className="font-bold text-[#1c1713] text-xs">{order.shippingAddress?.name}</p>
            <p className="text-[#5d534f] mt-0.5 leading-5 text-[11px]">{order.shippingAddress?.address}</p>
            <p className="text-[#5d534f] text-[11px]">{order.shippingAddress?.city}, {order.shippingAddress?.state} — {order.shippingAddress?.pincode}</p>
            <p className="text-[#8a807a] mt-1 text-[11px]">Phone: {order.shippingAddress?.phone}</p>
          </div>

          {/* Price Breakdown */}
          <div className="rounded-[16px] border border-[#efe4dc] bg-[#fffaf7] p-3.5 space-y-1.5">
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#8a807a] mb-1">Payment Breakdown</p>
            <div className="flex justify-between text-[#5d534f] text-[11px]">
              <span>Item Subtotal</span>
              <span>₹{order.subtotal?.toLocaleString('en-IN')}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-[#5a8a6a] text-[11px]">
                <span>Coupon Discount</span>
                <span>−₹{order.discount?.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between text-[#5d534f] text-[11px]">
              <span>Shipping &amp; Handling</span>
              <span>{order.deliveryFee === 0 ? 'FREE' : `₹${order.deliveryFee}`}</span>
            </div>
            <div className="flex justify-between text-[#5d534f] text-[11px]">
              <span>Taxes (Included GST 12%)</span>
              <span>₹{Math.round(order.total * 0.12).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between border-t border-[#efe4dc] pt-1.5 font-bold text-xs text-[#1c1713]">
              <span>Grand Total</span>
              <span>₹{order.total?.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        {/* Modal footer */}
        <div className="flex items-center justify-between border-t border-[#efe4dc] pt-3">
          <button
            type="button"
            onClick={handleDownloadInvoice}
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#b0875a] hover:underline cursor-pointer"
          >
            <i className="fa-solid fa-file-pdf" />
            <span>Tax Invoice</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#1c1713] px-5 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#b0875a] transition cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </BaseModal>
  )
}
