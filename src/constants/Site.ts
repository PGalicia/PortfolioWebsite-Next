export const SITE = {
  name: 'Patrick Galicia',
  role: 'Full Stack Engineer',
  url: 'https://www.patrickgalicia.com',
  email: 'galicia.patrick@gmail.com',
  location: 'Los Angeles, California',
  resume: '/resume.pdf',
  description:
    'Patrick Galicia is a full-stack engineer in Los Angeles building fast, accessible web products with React, Vue and Node.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/PGalicia' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/patrick-galicia/' },
    { label: 'Instagram', href: 'https://www.instagram.com/pat.on.theback/' },
  ],
} as const

export const NAV_LINKS = [
  { label: 'Projects', href: '/#projects' },
  { label: 'About', href: '/#about' },
  { label: 'Work', href: '/#work' },
  { label: 'Toolbox', href: '/#toolbox' },
] as const
