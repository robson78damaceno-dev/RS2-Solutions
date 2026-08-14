import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import heroImage from '../assets/hero-cover.png'
import Button from './Button'
import Container from './Container'

const highlights = [
  'Infraestrutura de redes',
  'CFTV empresarial',
  'Suporte contínuo',
]

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Infraestrutura de redes, rack e câmeras CFTV"
          className="h-full w-full object-cover scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(12,16,23,0.94) 0%, rgba(12,16,23,0.82) 40%, rgba(12,16,23,0.45) 68%, rgba(12,16,23,0.7) 100%), linear-gradient(to top, rgba(12,16,23,0.92) 0%, transparent 42%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-35"
          style={{
            background:
              'radial-gradient(ellipse 50% 40% at 15% 55%, rgba(29,110,245,0.32), transparent 60%)',
          }}
        />
      </div>

      <Container className="relative flex min-h-[100svh] flex-col justify-end pb-16 pt-28 sm:justify-center sm:pb-24 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-5 font-display text-sm font-semibold uppercase tracking-[0.28em] text-accent-light">
            RS2 Solutions
          </p>
          <h1 className="font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[4rem]">
            Infraestrutura de TI e Segurança para sua Empresa
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
            Soluções completas em redes, suporte técnico, manutenção e sistemas de monitoramento
            CFTV — com padrão profissional e atendimento empresarial.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              whatsapp
              message="Olá! Gostaria de solicitar um orçamento pelo WhatsApp."
              className="w-full sm:w-auto"
            >
              Solicitar orçamento
            </Button>
            <Button variant="outline" href="#servicos" className="w-full sm:w-auto">
              Conhecer soluções
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </div>

          <ul className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3">
            {highlights.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.1, duration: 0.5 }}
                className="flex items-center gap-2 text-sm text-text-muted"
              >
                <Check className="h-4 w-4 text-accent-light" aria-hidden />
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </Container>
    </section>
  )
}
