import { useState } from 'react'
import { Loader2, CheckCircle2 } from 'lucide-react'
import { serviceOptions } from '../data/services'
import { submitContact } from '../services/contactService'
import { sanitizeFormData } from '../utils/sanitize'
import { validateContactForm } from '../utils/validation'
import { getWhatsAppUrl } from '../utils/whatsapp'
import Button from './Button'

const initialValues = {
  name: '',
  company: '',
  phone: '',
  email: '',
  service: '',
  message: '',
}

const fieldClass =
  'w-full rounded-md border border-border bg-surface px-4 py-3 text-sm text-text placeholder:text-text-subtle transition-colors focus:border-accent-light focus:outline-none'

export default function ContactForm({ compact = false }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMessage('')
    setStatus('idle')

    const sanitized = sanitizeFormData(values)
    const { isValid, errors: validationErrors } = validateContactForm(sanitized)

    if (!isValid) {
      setErrors(validationErrors)
      return
    }

    setStatus('loading')
    try {
      const result = await submitContact(sanitized)

      if (result.via === 'local') {
        const waMessage = [
          'Olá! Solicitei orçamento pelo site.',
          `Nome: ${sanitized.name}`,
          `Empresa: ${sanitized.company}`,
          `Telefone: ${sanitized.phone}`,
          `E-mail: ${sanitized.email}`,
          `Serviço: ${sanitized.service}`,
          `Mensagem: ${sanitized.message}`,
        ].join('\n')

        window.open(getWhatsAppUrl(waMessage), '_blank', 'noopener,noreferrer')
      }

      setStatus('success')
      setValues(initialValues)
      setErrors({})
    } catch (err) {
      setStatus('error')
      setErrorMessage(err.message || 'Erro ao enviar. Tente novamente.')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-3 border border-border bg-surface-elevated px-6 py-12 text-center">
        <CheckCircle2 className="h-10 w-10 text-accent-light" aria-hidden />
        <h3 className="font-display text-xl font-semibold text-white">Solicitação enviada</h3>
        <p className="max-w-sm text-sm text-text-muted">
          Obrigado pelo contato. Em breve retornaremos com as informações do orçamento.
        </p>
        <Button type="button" variant="outline" onClick={() => setStatus('idle')}>
          Enviar outra solicitação
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4" autoComplete="on">
      <div className={`grid gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <Field
          label="Nome"
          name="name"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
          required
          autoComplete="name"
        />
        <Field
          label="Empresa"
          name="company"
          value={values.company}
          onChange={handleChange}
          error={errors.company}
          required
          autoComplete="organization"
        />
        <Field
          label="Telefone"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={handleChange}
          error={errors.phone}
          required
          placeholder="(61) 99999-9999"
          autoComplete="tel"
        />
        <Field
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
          required
          autoComplete="email"
        />
      </div>

      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-text">
          Serviço desejado <span className="text-accent-light">*</span>
        </label>
        <select
          id="service"
          name="service"
          value={values.service}
          onChange={handleChange}
          className={fieldClass}
          required
        >
          <option value="">Selecione um serviço</option>
          {serviceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {errors.service && <p className="mt-1.5 text-xs text-red-400">{errors.service}</p>}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-text">
          Mensagem <span className="text-accent-light">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 4 : 5}
          value={values.message}
          onChange={handleChange}
          className={`${fieldClass} resize-y`}
          placeholder="Descreva sua necessidade..."
          required
        />
        {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
      </div>

      {errorMessage && (
        <p className="text-sm text-red-400" role="alert">
          {errorMessage}
        </p>
      )}

      <Button type="submit" className="w-full sm:w-auto" disabled={status === 'loading'}>
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Enviando...
          </>
        ) : (
          'Solicitar orçamento'
        )}
      </Button>
    </form>
  )
}

function Field({ label, name, error, required, ...props }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-text">
        {label} {required && <span className="text-accent-light">*</span>}
      </label>
      <input id={name} name={name} className={fieldClass} required={required} {...props} />
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  )
}
