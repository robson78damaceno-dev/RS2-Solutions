const DEFAULT_WHATSAPP = '5561999644995'

export function getWhatsAppNumber() {
  return import.meta.env.VITE_WHATSAPP_NUMBER || DEFAULT_WHATSAPP
}

export function getWhatsAppUrl(message) {
  const number = getWhatsAppNumber()
  const base = `https://wa.me/${number}`
  if (!message) return base
  return `${base}?text=${encodeURIComponent(message)}`
}

export function getContactEmail() {
  return import.meta.env.VITE_CONTACT_EMAIL || ''
}
