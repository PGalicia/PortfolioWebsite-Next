import { SITE } from '@/constants/Site'

/** Inverted amber status bar. */
export default function Footer() {
  return (
    <footer className="bg-primary font-crt text-xl leading-tight text-black uppercase">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4">
        <p>Ready.</p>
        <p className="hidden md:block">Built with Next.js + Tailwind CSS</p>
        <p>
          &copy; {new Date().getFullYear()} {SITE.name}
        </p>
      </div>
    </footer>
  )
}
