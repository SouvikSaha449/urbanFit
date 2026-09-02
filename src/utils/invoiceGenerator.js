/**
 * Luxury Tax Invoice Generator for UrbanFit E-Commerce
 * Generates an authentic, formatted PDF / printable tax invoice document with GST breakdown.
 */

export function generateInvoiceHTML(order) {
  const invoiceNumber = `INV-${new Date(order.createdAt || Date.now()).getFullYear()}-${(order.id || 'UF9999').replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase()}`
  const orderDate = new Date(order.createdAt || Date.now()).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
  
  const items = Array.isArray(order.items) ? order.items : []
  const subtotal = order.subtotal || items.reduce((acc, it) => acc + (it.price * (it.quantity || 1)), 0)
  const discount = order.discount || 0
  const shipping = order.shippingFee || (subtotal >= 999 ? 0 : 99)
  const taxableAmount = Math.max(0, subtotal - discount)
  const cgst = Math.round((taxableAmount * 0.09) * 100) / 100
  const sgst = Math.round((taxableAmount * 0.09) * 100) / 100
  const total = order.total || (taxableAmount + shipping)

  const shippingAddr = order.shippingAddress || {
    fullName: order.customerName || 'Valued Customer',
    street: order.address || 'Standard Delivery Address',
    city: order.city || 'Mumbai',
    state: order.state || 'Maharashtra',
    pinCode: order.pinCode || '400001',
    phone: order.phone || '+91 98765 43210',
  }

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Tax Invoice - ${invoiceNumber}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
    
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
      color: #1c1713;
      background: #ffffff;
      padding: 40px;
      font-size: 13px;
      line-height: 1.5;
    }
    .invoice-card {
      max-width: 800px;
      margin: 0 auto;
      border: 1px solid #e8e2dc;
      border-radius: 16px;
      padding: 40px;
      background: #ffffff;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #1c1713;
      padding-bottom: 24px;
      margin-bottom: 28px;
    }
    .brand-title {
      font-family: 'Cinzel', serif;
      font-size: 26px;
      font-weight: 700;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: #1c1713;
    }
    .brand-subtitle {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #8a807a;
      margin-top: 4px;
    }
    .invoice-meta {
      text-align: right;
    }
    .invoice-title {
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #b0875a;
    }
    .meta-line {
      font-size: 12px;
      color: #5d534f;
      margin-top: 3px;
    }
    .meta-line strong {
      color: #1c1713;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 32px;
      margin-bottom: 32px;
    }
    .info-block {
      background: #faf8f5;
      border: 1px solid #eee8e2;
      border-radius: 10px;
      padding: 16px 20px;
    }
    .info-title {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #8a807a;
      margin-bottom: 8px;
    }
    .info-content {
      font-size: 13px;
      color: #2b2521;
    }
    .table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 28px;
    }
    .table th {
      background: #1c1713;
      color: #ffffff;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      text-align: left;
      padding: 12px 14px;
    }
    .table th:last-child, .table td:last-child {
      text-align: right;
    }
    .table td {
      padding: 12px 14px;
      border-bottom: 1px solid #eee8e2;
      font-size: 13px;
    }
    .table tr:nth-child(even) td {
      background: #faf8f5;
    }
    .item-desc {
      font-size: 11px;
      color: #8a807a;
      margin-top: 2px;
    }
    .totals-container {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 32px;
    }
    .totals-table {
      width: 320px;
    }
    .totals-row {
      display: flex;
      justify-content: space-between;
      padding: 6px 0;
      font-size: 13px;
      color: #5d534f;
    }
    .totals-row.grand-total {
      border-top: 2px solid #1c1713;
      margin-top: 8px;
      padding-top: 12px;
      font-size: 16px;
      font-weight: 700;
      color: #1c1713;
    }
    .badge-paid {
      display: inline-block;
      padding: 40px 0 0 0;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #388e3c;
    }
    .footer {
      border-top: 1px dashed #d9cdc4;
      padding-top: 20px;
      text-align: center;
      font-size: 11px;
      color: #8a807a;
    }
    @media print {
      body { padding: 0; background: #ffffff; }
      .invoice-card { border: none; padding: 20px; }
      .no-print { display: none; }
    }
  </style>
</head>
<body>
  <div class="invoice-card">
    <div class="header">
      <div>
        <h1 class="brand-title">URBANFIT</h1>
        <p class="brand-subtitle">Atelier Luxury E-Commerce</p>
        <p style="font-size: 11px; color: #8a807a; margin-top: 6px;">
          UrbanFit Retail Private Limited<br>
          GSTIN: 27AABCU1234F1Z8 | CIN: U74999MH2026PTC123456<br>
          Bandra Kurla Complex, Mumbai, Maharashtra 400051
        </p>
      </div>
      <div class="invoice-meta">
        <div class="invoice-title">TAX INVOICE</div>
        <p class="meta-line">Invoice No: <strong>${invoiceNumber}</strong></p>
        <p class="meta-line">Order ID: <strong>#${order.id || 'UF-0000'}</strong></p>
        <p class="meta-line">Date: <strong>${orderDate}</strong></p>
        <p class="meta-line">Payment: <strong>${(order.paymentMethod || 'Prepaid').toUpperCase()}</strong></p>
      </div>
    </div>

    <div class="grid-2">
      <div class="info-block">
        <div class="info-title">Billed & Shipped To</div>
        <div class="info-content">
          <strong>${shippingAddr.fullName}</strong><br>
          ${shippingAddr.street}<br>
          ${shippingAddr.city}, ${shippingAddr.state} - ${shippingAddr.pinCode}<br>
          Phone: ${shippingAddr.phone}
        </div>
      </div>
      <div class="info-block">
        <div class="info-title">Shipping & Logistics Partner</div>
        <div class="info-content">
          <strong>UrbanFit Express Premier</strong><br>
          Waybill / AWB: <strong>AWB-${(order.id || 'UF').slice(-4)}8923</strong><br>
          Status: <span style="color: #b0875a; font-weight: 600;">${(order.status || 'Confirmed').toUpperCase()}</span><br>
          Estimated Delivery: Within 2-3 Business Days
        </div>
      </div>
    </div>

    <table class="table">
      <thead>
        <tr>
          <th>#</th>
          <th>Item Description</th>
          <th>HSN/SAC</th>
          <th>Size / Color</th>
          <th>Qty</th>
          <th>Unit Price</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        ${items.map((item, idx) => `
          <tr>
            <td>${idx + 1}</td>
            <td>
              <strong>${item.title}</strong>
              <div class="item-desc">SKU: UF-${(item.id || 'ITM').toUpperCase()}</div>
            </td>
            <td>6204</td>
            <td>${item.selectedSize || 'Standard'} / ${item.selectedColor || 'Default'}</td>
            <td>${item.quantity || 1}</td>
            <td>₹${(item.price || 0).toLocaleString('en-IN')}</td>
            <td>₹${((item.price || 0) * (item.quantity || 1)).toLocaleString('en-IN')}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>

    <div class="totals-container">
      <div class="totals-table">
        <div class="totals-row">
          <span>Items Subtotal:</span>
          <span>₹${subtotal.toLocaleString('en-IN')}</span>
        </div>
        ${discount > 0 ? `
          <div class="totals-row" style="color: #388e3c;">
            <span>Coupon Discount:</span>
            <span>-₹${discount.toLocaleString('en-IN')}</span>
          </div>
        ` : ''}
        <div class="totals-row">
          <span>CGST (9%):</span>
          <span>₹${cgst.toLocaleString('en-IN')}</span>
        </div>
        <div class="totals-row">
          <span>SGST (9%):</span>
          <span>₹${sgst.toLocaleString('en-IN')}</span>
        </div>
        <div class="totals-row">
          <span>Shipping & Handling:</span>
          <span>${shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
        </div>
        <div class="totals-row grand-total">
          <span>Total Amount Paid:</span>
          <span>₹${total.toLocaleString('en-IN')}</span>
        </div>
        <div class="badge-paid">
          ✓ Digital Payment Verified & Approved
        </div>
      </div>
    </div>

    <div class="footer">
      <p>This is a computer-generated tax invoice and does not require a physical signature.</p>
      <p style="margin-top: 4px;">Thank you for shopping with UrbanFit. For returns or support, visit urbanfit.com/returns or contact concierge@urbanfit.com</p>
    </div>
  </div>
</body>
</html>
  `.trim()
}

/**
 * Downloads or opens print preview for the order invoice
 */
export function downloadOrderInvoice(order) {
  const htmlContent = generateInvoiceHTML(order)
  const printWindow = window.open('', '_blank', 'width=900,height=800')
  if (printWindow) {
    printWindow.document.open()
    printWindow.document.write(htmlContent)
    printWindow.document.close()
    // Give time for fonts to render, then open print dialog
    printWindow.setTimeout(() => {
      printWindow.focus()
      printWindow.print()
    }, 400)
  } else {
    // Fallback if popup blocked: create downloadable HTML file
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
