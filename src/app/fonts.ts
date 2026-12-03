import { JetBrains_Mono, Poppins, Source_Serif_4, VT323 } from 'next/font/google'

export const poppins = Poppins({
  weight: ['400', '600', '700', '900'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
})

export const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  style: ['italic'],
  display: 'swap',
  variable: '--font-source-serif',
})

export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains',
})

// Terminal chrome (title bars, nav, prompts, buttons). Never below 18px.
export const vt323 = VT323({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-vt323',
})
