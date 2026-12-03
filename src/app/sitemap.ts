import type { MetadataRoute } from 'next'

import { PROJECTS } from '@/constants/Projects'
import { SITE } from '@/constants/Site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, changeFrequency: 'monthly', priority: 1 },
    ...PROJECTS.map(({ id }) => ({
      url: `${SITE.url}/projects/${id}`,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ]
}
