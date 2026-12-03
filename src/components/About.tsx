import Image from 'next/image'

import SectionHeading from '@/components/SectionHeading'
import TerminalWindow from '@/components/TerminalWindow'
import { SITE } from '@/constants/Site'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="wrap py-16 md:py-24">
      <SectionHeading id="about-heading" prompt="TYPE ABOUT.TXT">
        About me
      </SectionHeading>

      <div className="flex flex-col gap-12 md:flex-row md:items-start md:gap-10">
        <TerminalWindow
          title="portrait.jpg"
          className="mx-2 mt-2 w-[calc(100%-1rem)] max-w-xs shrink-0 shadow-portrait md:w-72"
          bodyClassName="group relative aspect-[3/4] overflow-hidden bg-white"
        >
          <Image
            src="/images/portrait.jpg"
            alt={`Portrait of ${SITE.name}`}
            fill
            sizes="(min-width: 768px) 288px, 320px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </TerminalWindow>

        <TerminalWindow title="about.txt" className="min-w-0 flex-1 shadow-offset-lg">
          <div className="space-y-5 text-lg leading-relaxed">
            <p>
              Hi, I&apos;m <strong className="font-semibold text-white">{SITE.name}</strong>, a full-stack engineer
              based in {SITE.location}. I&apos;m currently a Senior Software Engineer at{' '}
              <strong className="font-semibold text-white">Credit Acceptance</strong>.
            </p>
            <p>
              Before that, I spent five years building for the web at Fandom, Red Ventures and CBS Interactive: moving
              Metacritic to Nuxt, rebuilding Giant Bomb&apos;s sign-up flow, and chasing every point of Core Web Vitals.
            </p>
            <p>
              These days I build with AI, too. I use Claude Code to turn repetitive engineering work into internal
              tools, like a form-prefill tool and a feature-flag panel that cut manual testing from minutes to seconds,
              while I own the design and review every change.
            </p>
            <p>
              A B.S. in software engineering laid the foundation; curiosity keeps me learning the rest. I&apos;m always
              happy to talk about interesting problems, side projects, or what&apos;s next.
            </p>
          </div>
        </TerminalWindow>
      </div>
    </section>
  )
}
