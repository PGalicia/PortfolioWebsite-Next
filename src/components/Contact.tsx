import Button from '@/components/Button'
import Prompt from '@/components/Prompt'
import SectionHeading from '@/components/SectionHeading'
import TerminalLink from '@/components/TerminalLink'
import TerminalWindow from '@/components/TerminalWindow'
import { SITE } from '@/constants/Site'

/** Full-bleed forest-green band: the page's one change of ground. */
export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-secondary py-16 md:py-24">
      <div className="wrap">
        <SectionHeading id="contact-heading">Let&apos;s talk</SectionHeading>

        <TerminalWindow title="contact.sh" className="shadow-[0.5rem_0.5rem_0_0_#000]">
          <Prompt className="mb-4 break-all" decorative={false}>
            MAIL {SITE.email.toUpperCase()}
          </Prompt>
          <p className="max-w-prose text-lg leading-relaxed md:text-xl">
            Have a project in mind, a question about something I&apos;ve built, or just want to say hi? My inbox is
            open.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href={`mailto:${SITE.email}`}>Email me</Button>
            <Button href={SITE.resume} variant="secondary">
              Resume.pdf
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-xl">
            {SITE.socials.map(({ label, href }) => (
              <li key={href}>
                <TerminalLink href={href}>{label}</TerminalLink>
              </li>
            ))}
          </ul>
        </TerminalWindow>
      </div>
    </section>
  )
}
