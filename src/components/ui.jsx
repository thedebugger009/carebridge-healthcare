import { forwardRef } from 'react'
import { Link } from 'react-router-dom'

export const Container = ({ children, className = '' }) => (
  <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 ${className}`}>{children}</div>
)

export const Button = ({ children, to, href, variant = 'primary', className = '', ...props }) => {
  const styles =
    variant === 'primary'
      ? 'bg-clinical text-white shadow-sm hover:bg-clinical-dark'
      : variant === 'outline'
        ? 'border border-clinical/30 bg-white text-clinical hover:border-clinical hover:bg-mist'
        : variant === 'amber'
          ? 'bg-warm-amber text-ink shadow-sm hover:bg-[#C6822B]'
          : variant === 'white'
            ? 'bg-white text-clinical shadow-sm hover:bg-mist'
            : 'bg-medical-teal text-white shadow-sm hover:bg-[#0A6E7E]'

  const base = `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] ${styles} ${className}`

  if (to) {
    return (
      <Link className={base} to={to} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a className={base} href={href} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={base} {...props}>
      {children}
    </button>
  )
}

export const Badge = ({ children, variant = 'default', className = '' }) => {
  const tone =
    variant === 'amber'
      ? 'bg-warm-sand text-[#8A5412] border border-warm-amber/30'
      : variant === 'teal'
        ? 'bg-[#E6F6F8] text-[#096473] border border-medical-teal/20'
        : 'bg-mist text-clinical border border-line'

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${tone} ${className}`}
    >
      {children}
    </span>
  )
}

export const Card = ({ children, className = '' }) => (
  <article className={`rounded-2xl border border-line bg-white shadow-card ${className}`}>
    {children}
  </article>
)

export const SectionHeading = ({ eyebrow, title, copy, center = false, light = false }) => (
  <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
    <p className={`eyebrow ${light ? '!text-[#F1BE7E]' : ''}`}>{eyebrow}</p>
    <h2
      className={`mt-3 text-3xl leading-tight sm:text-4xl ${
        light ? 'text-white' : 'text-clinical-dark'
      }`}
    >
      {title}
    </h2>
    {copy && (
      <p className={`mt-4 text-base leading-7 ${light ? 'text-[#D6E5EE]' : 'text-muted'}`}>
        {copy}
      </p>
    )}
  </div>
)

export const FormField = forwardRef(({ label, error, ...props }, ref) => (
  <label className="block text-sm font-semibold text-ink">
    <span className="mb-2 block">{label}</span>
    <input ref={ref} className="field" {...props} />
    {error && <span className="mt-1.5 block text-xs font-medium text-red-700">{error.message}</span>}
  </label>
))
FormField.displayName = 'FormField'

export const SelectField = forwardRef(({ label, error, children, ...props }, ref) => (
  <label className="block text-sm font-semibold text-ink">
    <span className="mb-2 block">{label}</span>
    <select ref={ref} className="field" {...props}>
      {children}
    </select>
    {error && <span className="mt-1.5 block text-xs font-medium text-red-700">{error.message}</span>}
  </label>
))
SelectField.displayName = 'SelectField'
