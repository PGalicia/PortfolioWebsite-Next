import { PROJECTS } from '@/constants/Projects'

export function getProject(id: string) {
  return PROJECTS.find((project) => project.id === id)
}

/** "home-page-with-build.webp" -> "Home Page With Build" */
export function captionFromFile(fileName: string) {
  return fileName
    .replace(/\.[^.]+$/, '')
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

/** First ~155 characters of an HTML description, as plain text. */
export function summaryFromHtml(html: string) {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  return text.length > 155 ? `${text.slice(0, 152).trimEnd()}…` : text
}
