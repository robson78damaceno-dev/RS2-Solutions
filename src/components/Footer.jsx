import { Server, Phone, ArrowUpRight } from 'lucide-react'
import Container from './Container'
import { getWhatsAppNumber, getWhatsAppUrl } from '../utils/whatsapp'

function formatPhone(number) {
  const digits = number.replace(/\D/g, '')
  if (digits.length === 13) {
    return `(${digits.slice(2, 4)}) ${digits.slice(4, 9)}-${digits.slice(9)}`
  }
  return number
}

const tags = ['Infraestrutura', 'Redes', 'Suporte', 'CFTV']

export default function Footer() {
  const year = new Date().getFullYear()
  const phone = formatPhone(getWhatsAppNumber())

  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            'linear-gradient(180deg, rgba(37,99,235,0.08) 0%, transparent 40%), linear-gradient(180deg, rgba(26,31,42,0.95) 0%, rgba(20,24,32,0.98) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-light/50 to-transparent"
        aria-hidden
      />

      <Container className="relative py-8 sm:py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
          <div className="max-w-md">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/30 bg-accent-soft text-accent-light">
                <Server className="h-4 w-4" aria-hidden />
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-white">
                RS2 <span className="text-accent-light">Solutions</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-text-muted">
              Infraestrutura de TI, redes, suporte empresarial e CFTV para empresas no DF e Entorno.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border/80 bg-surface/50 px-2.5 py-1 text-[11px] font-medium text-text-subtle"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <a
            href={getWhatsAppUrl('Olá! Vim pelo site da RS2 Solutions.')}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-2.5 text-sm text-text-muted transition-colors hover:text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface/60 text-accent-light transition-colors group-hover:border-accent/40">
              <Phone className="h-4 w-4" aria-hidden />
            </span>
            {phone}
            <ArrowUpRight
              className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100"
              aria-hidden
            />
          </a>
        </div>

        <div className="mt-7 flex flex-col gap-3 border-t border-border/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-text-subtle">
            © {year} RS2 Solutions. Todos os direitos reservados.
          </p>
          <a
            href={getWhatsAppUrl('Olá! Gostaria de solicitar um orçamento com a RS2 Solutions.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 text-xs font-medium text-accent-light transition-colors hover:text-white"
          >
            Falar no WhatsApp
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        </div>
      </Container>
    </footer>
  )
}
