export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const alignment = align === 'center' ? 'mx-auto text-center' : ''

  return (
    <div className={`mb-12 max-w-3xl ${alignment} ${className}`}>
      {eyebrow && (
        <p className="mb-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-light">
          <span className="inline-block h-px w-6 bg-accent-light/80" aria-hidden />
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-[2rem] font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
          {description}
        </p>
      )}
    </div>
  )
}
