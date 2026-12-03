import Link from 'next/link'

import Button from '@/components/Button'

import { NAV_LINKS, SITE } from '@/constants/Site'

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-primary/40 bg-bg/85 backdrop-blur-md">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={`${SITE.name}, home`}
          className="inline-flex min-h-11 min-w-11 items-center font-crt text-[1.75rem] leading-none text-primary text-shadow-glow"
        >
          PG<span className="hidden min-[400px]:inline">-DOS</span>
        </Link>

        <ul className="flex items-center gap-3 font-crt text-xl uppercase sm:gap-6">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} className="inline-block py-3 text-muted transition-colors hover:text-primary">
                {label}
              </Link>
            </li>
          ))}
          <li className="hidden sm:block">
            <Button href={SITE.resume} variant="secondary">
              Resume.pdf
            </Button>
          </li>
        </ul>
      </nav>
    </header>
  )
}
