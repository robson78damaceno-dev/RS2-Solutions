const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_REGEX = /^[\d\s()-]{10,20}$/

export function validateContactForm(values) {
  const errors = {}

  if (!values.name || values.name.length < 2) {
    errors.name = 'Informe seu nome completo.'
  }

  if (!values.company || values.company.length < 2) {
    errors.company = 'Informe o nome da empresa.'
  }

  const phoneDigits = (values.phone || '').replace(/\D/g, '')
  if (!values.phone || phoneDigits.length < 10 || !PHONE_REGEX.test(values.phone)) {
    errors.phone = 'Informe um telefone válido com DDD.'
  }

  if (!values.email || !EMAIL_REGEX.test(values.email)) {
    errors.email = 'Informe um e-mail válido.'
  }

  if (!values.service) {
    errors.service = 'Selecione o serviço desejado.'
  }

  if (!values.message || values.message.length < 10) {
    errors.message = 'Descreva sua necessidade com pelo menos 10 caracteres.'
  }

  if (values.message && values.message.length > 2000) {
    errors.message = 'A mensagem deve ter no máximo 2000 caracteres.'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}
