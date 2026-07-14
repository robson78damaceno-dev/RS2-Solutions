/**
 * Remove tags HTML e normaliza espaços — mitiga XSS em exibição futura.
 */
export function sanitizeText(value) {
  if (typeof value !== 'string') return ''
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[<>"'`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function sanitizeFormData(data) {
  const sanitized = {}
  for (const [key, value] of Object.entries(data)) {
    sanitized[key] = sanitizeText(String(value ?? ''))
  }
  return sanitized
}
