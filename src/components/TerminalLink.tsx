import Link from 'next/link'

type Props = {
  href: string
  children: React.ReactNode
  className?: string
}

/** The site's signature "> link". Opens off-site URLs in a new tab. */
export default function TerminalLink({ href, children, className = '' }: Props) {
  const classes = `group inline-flex min-h-11 w-fit items-center gap-2 py-1 transition-colors hover:text-primary ${className}`
  const content = (
    <>
      <span aria-hidden="true" className="text-primary transition-transform duration-200 group-hover:translate-x-1">
        &gt;
      </span>
      <span>{children}</span>
    </>
  )

  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    )
  }

  if (href.startsWith('/') && !href.endsWith('.pdf')) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    )
  }

  return (
    <a href={href} className={classes}>
      {content}
    </a>
  )
}
