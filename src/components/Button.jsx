import { Link } from 'react-router-dom'
import { getWhatsAppUrl } from '../utils/whatsapp'

const base =
  'inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light disabled:pointer-events-none disabled:opacity-60'

const variants = {
  primary: 'bg-accent text-white hover:bg-accent-light',
  outline:
    'border border-border bg-transparent text-text hover:border-accent-light hover:text-white',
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
