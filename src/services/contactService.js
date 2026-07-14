import { sanitizeFormData } from '../utils/sanitize'

/**
 * Envia o formulário de contato.
 * Se VITE_CONTACT_API_URL estiver definido, faz POST para a API.
 * Caso contrário, simula sucesso (pronto para integração futura).
 */
export async function submitContact(rawPayload) {
  const payload = sanitizeFormData(rawPayload)
  const apiUrl = import.meta.env.VITE_CONTACT_API_URL

  if (apiUrl) {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      throw new Error('Não foi possível enviar a solicitação. Tente novamente.')
    }

    return { success: true, via: 'api' }
  }

  // Integração futura: sem API configurada, não persiste dados sensíveis.
  await new Promise((resolve) => setTimeout(resolve, 800))
  return { success: true, via: 'local', payload }
}
