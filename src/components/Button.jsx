import { Link } from 'react-router-dom'
import { getWhatsAppUrl } from '../utils/whatsapp'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light disabled:pointer-events-none disabled:opacity-60'

const variants = {
  primary:
    'bg-accent text-white shadow-[0_0_0_1px_rgba(77,143,255,0.25),0_12px_40px_rgba(29,110,245,0.35)] hover:bg-accent-light hover:shadow-[0_0_0_1px_rgba(77,143,255,0.4),0_16px_48px_rgba(29,110,245,0.45)] hover:-translate-y-0.5',
  outline:
    'border border-white/20 bg-white/5 text-text backdrop-blur-sm hover:border-accent-light/50 hover:bg-white/10 hover:text-white',
  ghost: 'bg-transparent text-text-muted hover:text-white',
}

export default function Button({
  children,
  variant = 'primary',
  to,
  href,
  whatsapp,
  message,
  type = 'button',
  className = '',
  ...props
}) {
  const classes = `${base} ${variants[variant] || variants.primary} ${className}`

  if (whatsapp) {
    return (
      <a
        href={getWhatsAppUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
      </a>
    )
  }

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
