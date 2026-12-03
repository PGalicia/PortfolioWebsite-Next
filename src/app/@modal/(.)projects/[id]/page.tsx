import { notFound } from 'next/navigation'

import ProjectDetail from '@/components/ProjectDetail'
import ProjectDialog from '@/components/ProjectDialog'
import { PROJECTS } from '@/constants/Projects'
import { getProject } from '@/lib'

export function generateStaticParams() {
  return PROJECTS.map(({ id }) => ({ id }))
}

export default async function ProjectModal({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = getProject(id)
  if (!project) notFound()

  return (
    <ProjectDialog title={`${project.id}.exe`}>
      <ProjectDetail project={project} titleAs="h2" />
    </ProjectDialog>
  )
}
