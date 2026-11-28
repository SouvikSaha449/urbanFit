'use server'

export async function submitNewsletterAction(email) {
  const cleaned = typeof email === 'string' ? email.trim() : ''
  if (!cleaned || !/^\S+@\S+\.\S+$/.test(cleaned)) {
    return { ok: false, error: 'Please enter a valid email address.' }
  }
  return { ok: true, email: cleaned }
}

export async function submitContactAction({ name, email, orderId = '', subject = 'Order Inquiry', message }) {
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return { ok: false, error: 'Please complete all required fields.' }
  }
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
    return { ok: false, error: 'Please enter a valid email address.' }
  }
  const ticketId = `UF-REQ${Math.floor(1000 + Math.random() * 9000)}`
  return {
    ok: true,
    ticketId,
    subject,
    orderId: orderId.trim(),
  }
}

export async function submitReturnAction({ orderId, reason, returnType }) {
  const cleanedId = typeof orderId === 'string' ? orderId.trim().toUpperCase() : ''
  if (!cleanedId) {
    return { ok: false, error: 'Please enter a valid Order ID.' }
  }
  const requestId = `UF-RET${Math.floor(1000 + Math.random() * 9000)}`
  return {
    ok: true,
    requestId,
    orderId: cleanedId,
    reason,
    returnType,
  }
}
