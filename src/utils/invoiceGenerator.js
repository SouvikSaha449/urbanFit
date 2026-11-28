import { renderInvoiceDocument } from '@/utils/invoiceTemplate'

export function generateInvoiceHTML(order) {
  const created = new Date(order.createdAt || Date.now())
  const invoiceNumber = `INV-${created.getFullYear()}-${(order.id || 'UF9999').replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase()}`
  const orderDate = created.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

  const items = Array.isArray(order.items) ? order.items : []
  const subtotal = order.subtotal || items.reduce((acc, it) => acc + it.price * (it.quantity || 1), 0)
  const discount = order.discount || 0
  const shipping = order.shippingFee || (subtotal >= 999 ? 0 : 99)
  const taxableAmount = Math.max(0, subtotal - discount)
  const cgst = Math.round(taxableAmount * 0.09 * 100) / 100
  const sgst = Math.round(taxableAmount * 0.09 * 100) / 100
  const total = order.total || taxableAmount + shipping

  const rawAddr = order.shippingAddress || {}
  const shippingAddr = {
    fullName: rawAddr.fullName || rawAddr.name || order.customerName || 'Valued Customer',
    street: rawAddr.street || rawAddr.address || order.address || 'Standard Delivery Address',
    city: rawAddr.city || order.city || 'Mumbai',
    state: rawAddr.state || order.state || 'Maharashtra',
    pinCode: rawAddr.pinCode || rawAddr.pincode || order.pinCode || order.pincode || '400001',
    phone: rawAddr.phone || order.phone || '+91 98765 43210',
  }

  return renderInvoiceDocument({
    invoiceNumber,
    order,
    orderDate,
    shippingAddr,
    items,
    subtotal,
    discount,
    cgst,
    sgst,
    shipping,
    total,
  })
}

export function downloadOrderInvoice(order) {
  const htmlContent = generateInvoiceHTML(order)
  const printWindow = window.open('', '_blank', 'width=900,height=800')
  if (printWindow) {
    printWindow.document.open()
    printWindow.document.write(htmlContent)
    printWindow.document.close()
    printWindow.setTimeout(() => {
      printWindow.focus()
      printWindow.print()
    }, 400)
  } else {
    const blob = new Blob([htmlContent], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Invoice-${order.id || 'Order'}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }
}
