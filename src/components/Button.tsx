import Link from 'next/link'

type Props = {
  href: string
  children: React.ReactNode
  /** primary: the one main action on a screen. secondary: everything else. */
  variant?: 'primary' | 'secondary'
  className?: string
}

// DOS menu commands: [ LABEL ] in VT323, one height (44px), square, 2px amber border.
// Hover lifts with the green offset shadow (secondary also inverts); press drops flat.
const base =
  'inline-flex min-h-11 items-center justify-center gap-2 border-2 border-primary px-4 text-center font-crt text-[1.375rem] leading-none uppercase transition-[transform,box-shadow,background-color,color] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-offset focus-visible:-translate-x-0.5 focus-visible:-translate-y-0.5 focus-visible:shadow-offset active:translate-x-0 active:translate-y-0 active:shadow-none'

const variants = {
  primary: 'bg-primary text-black',
  secondary:
    'bg-transparent text-primary hover:bg-primary hover:text-black focus-visible:bg-primary focus-visible:text-black',
}

export default function Button({ href, children, variant = 'primary', className = '' }: Props) {
  const classes = `${base} ${variants[variant]} ${className}`
  const label = (
    <>
      <span aria-hidden="true">[</span>
      <span>{children}</span>
      <span aria-hidden="true">]</span>
    </>
  )

  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {label}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    )
  }

  if (href.startsWith('/') && !href.endsWith('.pdf')) {
    return (
      <Link href={href} className={classes}>
        {label}
      </Link>
    )
  }

  return (
    <a href={href} className={classes}>
      {label}
    </a>
  )
}
