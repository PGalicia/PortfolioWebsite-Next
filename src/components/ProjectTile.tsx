import Image from 'next/image'
import Link from 'next/link'

import type { ProjectTileConfig } from '@/constants/ProjectTiles'
import type { ProjectType } from '@/types/ProjectType'

type Props = {
  project: ProjectType
  tile: ProjectTileConfig
}

// Matches each tier's rendered art width (tier 2 art is 130% of a ~420px tile).
const sizesByTier = {
  1: '(min-width: 768px) 340px, 80vw',
  2: '(min-width: 768px) 560px, 130vw',
  3: '(min-width: 768px) 120px, 30vw',
  4: '(min-width: 768px) 80px, 20vw',
} as const

export default function ProjectTile({ project, tile }: Props) {
  const { id, name, category } = project
  const { tier, logo, logoClass = '' } = tile
  const isFeature = tier <= 2

  return (
    <Link
      href={`/projects/${id}`}
      scroll={false}
      aria-label={isFeature ? undefined : `${name}, ${category}`}
      className="group relative block h-full overflow-hidden rounded-md border-2 border-primary/25 bg-bg p-4 transition-[transform,box-shadow,border-color] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-primary hover:shadow-offset-lg focus-visible:border-primary md:p-5"
    >
      {isFeature && (
        <div className="relative z-10">
          <h3 className="text-2xl leading-tight font-bold text-primary text-shadow-glow md:text-3xl">{name}</h3>
          <p className="mt-1 font-crt text-lg leading-none text-phosphor uppercase">{category}</p>
        </div>
      )}

      <Image
        src={`/images/projects/logo/${id}.png`}
        alt=""
        width={logo.width}
        height={logo.height}
        sizes={sizesByTier[tier]}
        className={
          isFeature
            ? `phosphor absolute h-auto max-w-none group-hover:scale-[1.03] ${logoClass}`
            : 'phosphor absolute inset-0 m-auto h-auto max-h-[68%] w-auto max-w-[68%] object-contain group-hover:scale-[1.06]'
        }
      />

      {/* Small tiles show no name, so reveal an "executable" label on hover and focus. */}
      {!isFeature && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-10 translate-y-full bg-black/85 px-1.5 py-1 text-center font-crt text-lg leading-none break-words text-primary uppercase opacity-0 transition-[transform,opacity] duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
        >
          {name}
        </span>
      )}
    </Link>
  )
}
