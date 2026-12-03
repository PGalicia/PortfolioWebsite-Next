import Button from '@/components/Button'
import TerminalLink from '@/components/TerminalLink'
import Typewriter from '@/components/Typewriter'
import { SITE } from '@/constants/Site'
import { TYPEWRITER_TEXTS } from '@/constants/TypewriterText'

const enter = 'animate-rise'

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="wrap flex flex-col justify-center py-14 sm:min-h-[calc(100svh-4rem)] md:py-16"
    >
      <p className={`${enter} mb-3 text-2xl md:text-4xl`}>
        <span className="mr-3 font-serif text-3xl font-semibold italic text-primary md:text-5xl">Hello.</span>
        My name is
      </p>

      <h1
        id="hero-heading"
        translate="no"
        className={`${enter} text-6xl leading-[0.95] font-black tracking-tight text-balance text-primary text-shadow-glow [animation-delay:80ms] sm:text-7xl md:text-8xl`}
      >
        {SITE.name}
      </h1>

      <div
        className={`${enter} mt-6 flex flex-col items-start gap-3 text-2xl [animation-delay:160ms] sm:flex-row sm:items-center sm:gap-4 md:mt-8 md:text-4xl`}
      >
        <span className="font-crt text-[1.75rem] md:text-[2.75rem]">I am a</span>
        <span className="bg-secondary px-4 py-3 font-serif text-white italic shadow-[0.25rem_0.25rem_0_0_var(--color-primary)]">
          {SITE.role}
        </span>
      </div>

      <p className={`${enter} mt-5 max-w-3xl text-xl leading-snug text-ink [animation-delay:240ms] md:mt-6 md:text-2xl`}>
        shipping web products since 2019 for Metacritic, Giant Bomb, Fandom and now Credit Acceptance,
      </p>

      <div
        className={`${enter} mt-4 grid grid-cols-[1fr_auto] items-center gap-x-3 text-2xl [animation-delay:320ms] sm:flex sm:items-start sm:gap-3 md:mt-5 md:text-4xl`}
      >
        <span className="shrink-0 font-bold italic">and I&apos;m</span>
        <Typewriter words={TYPEWRITER_TEXTS} />
      </div>

      <div className={`${enter} mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 [animation-delay:400ms]`}>
        <Button href="#projects">See my projects</Button>
        <TerminalLink href={SITE.resume} className="text-lg">
          Résumé (PDF)
        </TerminalLink>
      </div>
    </section>
  )
}
