import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import ProjectDetail from '@/components/ProjectDetail'
import TerminalLink from '@/components/TerminalLink'
import TerminalWindow from '@/components/TerminalWindow'
import { PROJECTS } from '@/constants/Projects'
import { getProject, summaryFromHtml } from '@/lib'

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return PROJECTS.map(({ id }) => ({ id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const project = getProject(id)
  if (!project) return {}

  const title = `${project.name}: ${project.category}`
  const description = summaryFromHtml(project.description)
  return {
    title,
    description,
    alternates: { canonical: `/projects/${id}` },
    openGraph: { title, description, url: `/projects/${id}`, type: 'article' },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params
  const project = getProject(id)
  if (!project) notFound()

  return (
    <main id="main" className="wrap py-12 md:py-16">
      <TerminalLink href="/#projects" className="font-mono text-sm text-muted">
        All projects
      </TerminalLink>
      <TerminalWindow title={`${project.id}.exe`} className="mt-10 shadow-offset-lg" bodyClassName="px-5 py-10 md:px-10">
        <ProjectDetail project={project} titleAs="h1" />
      </TerminalWindow>
    </main>
  )
}
