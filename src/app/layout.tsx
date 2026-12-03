import type { Metadata, Viewport } from 'next'

import { jetbrainsMono, poppins, sourceSerif, vt323 } from '@/app/fonts'
import Footer from '@/components/Footer'
import Nav from '@/components/Nav'
import { SITE } from '@/constants/Site'

import './globals.css'

const title = `${SITE.name} | ${SITE.role}`

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description: SITE.description,
    url: '/',
    siteName: SITE.name,
    locale: 'en_US',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title, description: SITE.description },
}

export const viewport: Viewport = {
  themeColor: '#0e0e0e',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
  modal,
}: {
  children: React.ReactNode
  modal: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${sourceSerif.variable} ${jetbrainsMono.variable} ${vt323.variable}`}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only rounded-md bg-primary px-4 py-3 font-semibold text-black focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          Skip to content
        </a>
        {/* Amber-phosphor duotone used by project tile art (.phosphor in globals.css). */}
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <filter id="phosphor" colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.055 1" />
              <feFuncG type="table" tableValues="0.055 0.624" />
              <feFuncB type="table" tableValues="0.055 0.161" />
            </feComponentTransfer>
          </filter>
        </svg>
        <Nav />
        {children}
        <Footer />
        {modal}
      </body>
    </html>
  )
}
