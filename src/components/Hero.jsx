import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import rackHero from '../assets/gallery/rack-1.jpg'
import Button from './Button'
import Container from './Container'

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border-subtle">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(10,10,11,0.35) 100%)',
        }}
      />

      <Container className="relative grid min-h-[100svh] items-center gap-12 pb-16 pt-28 lg:grid-cols-2 lg:gap-10 lg:pb-24 lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-5 font-display text-sm font-semibold uppercase tracking-[0.22em] text-accent-light">
            RS2 Solutions
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Infraestrutura de TI e Segurança para sua Empresa
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
            Soluções completas em redes, suporte técnico, manutenção e sistemas de monitoramento
            CFTV.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              whatsapp
              message="Olá! Gostaria de solicitar um orçamento pelo WhatsApp."
              className="w-full sm:w-auto"
            >
              Solicitar orçamento pelo WhatsApp
            </Button>
            <Button variant="outline" href="#servicos" className="w-full sm:w-auto">
              Conhecer serviços
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface-muted">
            <img
              src={rackHero}
              alt="Rack de servidores e infraestrutura de rede organizada"
              className="h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(145deg, rgba(37,99,235,0.18) 0%, transparent 40%), linear-gradient(to top, rgba(10,10,11,0.75) 0%, transparent 45%)',
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                Infraestrutura · Segurança · Suporte
              </p>
              <p className="mt-1 text-sm font-medium text-white">Organização de rack e redes</p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
