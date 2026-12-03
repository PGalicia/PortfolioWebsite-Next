import About from '@/components/About'
import Contact from '@/components/Contact'
import Experience from '@/components/Experience'
import Hero from '@/components/Hero'
import ProjectGrid from '@/components/ProjectGrid'
import Toolbox from '@/components/Toolbox'
import { SITE } from '@/constants/Site'

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  jobTitle: SITE.role,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Los Angeles', addressRegion: 'CA' },
  sameAs: SITE.socials.map(({ href }) => href),
}

export default function Home() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <Hero />
      <ProjectGrid />
      <About />
      <Experience />
      <Toolbox />
      <Contact />
    </main>
  )
}
