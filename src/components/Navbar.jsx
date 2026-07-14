import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Server } from 'lucide-react'
import { navLinks } from '../data/services'
import { useScrollNavbar } from '../hooks/useScrollNavbar'
import Button from './Button'
import Container from './Container'

export default function Navbar() {
  const scrolled = useScrollNavbar()
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-white' : 'text-text-muted hover:text-white'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-border/80 bg-surface/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent-soft text-accent-light">
            <Server className="h-5 w-5" aria-hidden />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            RS2 <span className="text-accent-light">Solutions</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
          <Button
            whatsapp
            message="Olá! Gostaria de solicitar um orçamento com a RS2 Solutions."
            className="!py-2.5 !text-sm"
          >
            Solicitar orçamento
          </Button>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-text md:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-border bg-surface-elevated md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-base ${
                    isActive ? 'bg-accent-soft text-white' : 'text-text-muted'
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <Button
              whatsapp
              message="Olá! Gostaria de solicitar um orçamento com a RS2 Solutions."
              className="mt-2 w-full"
              onClick={() => setOpen(false)}
            >
              Solicitar orçamento
            </Button>
          </Container>
        </div>
      )}
    </header>
  )
}
