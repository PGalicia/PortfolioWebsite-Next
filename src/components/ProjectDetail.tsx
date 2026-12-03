import Image from 'next/image'

import Button from '@/components/Button'
import Tag from '@/components/Tag'
import { SCREENSHOT_SIZES } from '@/constants/ScreenshotSizes'
import { captionFromFile } from '@/lib'
import type { ProjectType } from '@/types/ProjectType'

type Props = {
  project: ProjectType
  /** h1 on the standalone page, h2 inside the dialog over the home page. */
  titleAs?: 'h1' | 'h2'
}

export default function ProjectDetail({ project, titleAs: Title = 'h2' }: Props) {
  const { id, name, category, description, stack, images, demoLink, githubRepoLinks = [] } = project
  const links = [...(demoLink ? [demoLink] : []), ...githubRepoLinks]

  return (
    <article>
      <p className="font-crt text-xl text-phosphor uppercase">{category}</p>
      <Title
        id="project-title"
        className="mt-2 text-4xl font-bold tracking-tight text-balance text-primary text-shadow-glow-label md:text-5xl"
      >
        {name}.
      </Title>

      {/* Descriptions are authored HTML in src/constants/Projects.ts (trusted content). */}
      <div className="project-prose mt-8 text-lg" dangerouslySetInnerHTML={{ __html: description }} />

      <h3 className="mt-4 mb-3 font-crt text-xl text-phosphor uppercase">&gt; Stack</h3>
      <ul className="flex flex-wrap gap-2">
        {stack.map((item) => (
          <li key={item}>
            <Tag>{item}</Tag>
          </li>
        ))}
      </ul>

      {links.length > 0 && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {links.map(({ text, link }, index) => (
            <Button key={link} href={link} variant={index === 0 ? 'primary' : 'secondary'}>
              {text}
            </Button>
          ))}
        </div>
      )}

      {images.length > 0 && (
        <>
          <h3 className="mt-14 mb-6 font-crt text-xl text-phosphor uppercase">&gt; Screenshots</h3>
          <div className="space-y-12">
            {images.map((file) => {
              const [width, height] = SCREENSHOT_SIZES[`${id}/${file}`] ?? [1600, 1000]
              const caption = captionFromFile(file)
              const isTall = height / width > 2.2
              const isPortrait = height > width
              return (
                <figure key={file} className={isPortrait && !isTall ? 'mx-auto max-w-sm' : ''}>
                  <div
                    className={`overflow-hidden rounded-md border-2 border-secondary shadow-offset-lg ${isTall ? 'max-h-[70vh] overflow-y-auto' : ''}`}
                    {...(isTall ? { tabIndex: 0, role: 'region', 'aria-label': `${caption} (scrollable)` } : {})}
                  >
                    <Image
                      src={`/images/projects/screenshots/${id}/${file}`}
                      alt={`${name}: ${caption}`}
                      width={width}
                      height={height}
                      sizes="(min-width: 896px) 800px, 100vw"
                      className="h-auto w-full"
                      unoptimized={file.endsWith('.gif')}
                    />
                  </div>
                  <figcaption className="mt-3 text-center font-crt text-lg text-muted uppercase">{caption}</figcaption>
                </figure>
              )
            })}
          </div>
        </>
      )}
    </article>
  )
}
