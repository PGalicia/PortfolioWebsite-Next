import ProjectTile from '@/components/ProjectTile'
import SectionHeading from '@/components/SectionHeading'
import TerminalWindow from '@/components/TerminalWindow'
import { PROJECT_TILES } from '@/constants/ProjectTiles'
import { PROJECTS } from '@/constants/Projects'

// Bento placement: 4 columns on phones, 8 from md up, on a fixed row unit.
const placementByTier = {
  1: 'col-span-4 row-span-3',
  2: 'col-span-4 row-span-2',
  3: 'col-span-2 row-span-2 md:row-span-1',
  4: 'col-span-1 row-span-1',
} as const

export default function ProjectGrid() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="wrap py-16 md:py-24">
      <SectionHeading id="projects-heading" prompt="CD PROJECTS">
        Projects
      </SectionHeading>

      <TerminalWindow title="C:\PROJECTS" bodyClassName="p-3 md:p-4">
        <ul className="grid auto-rows-[5.5rem] grid-cols-4 gap-3 md:grid-cols-8 md:gap-4">
          {PROJECTS.map((project) => {
            const tile = PROJECT_TILES[project.id]
            if (!tile) return null
            return (
              <li key={project.id} className={placementByTier[tile.tier]}>
                <ProjectTile project={project} tile={tile} />
              </li>
            )
          })}
        </ul>
      </TerminalWindow>
    </section>
  )
}
