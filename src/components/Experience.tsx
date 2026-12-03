import SectionHeading from '@/components/SectionHeading'
import TerminalLink from '@/components/TerminalLink'
import { EXPERIENCE } from '@/constants/Experience'
import type { ExperienceType } from '@/types/ExperienceType'

const RECENT_COUNT = 3

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december']

/** "October 2022 - November 2024" -> "2022.10 → 2024.11" */
function logDate(dateString: string) {
  return dateString
    .split(/\s+-\s+/)
    .map((part) => {
      const match = part.match(/^(\w+)\s+(\d{4})$/)
      const month = match ? MONTHS.indexOf(match[1].toLowerCase()) : -1
      return month >= 0 ? `${match![2]}.${String(month + 1).padStart(2, '0')}` : part.toUpperCase()
    })
    .join(' → ')
}

function Entry({ title, company, link, location, dateString, tasks }: ExperienceType) {
  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className="absolute top-1 -left-[calc(1.5rem+0.4em)] font-crt text-2xl leading-none text-primary md:-left-[calc(2.5rem+0.4em)]"
      >
        ■
      </span>
      <p className="font-crt text-xl leading-none text-phosphor">[{logDate(dateString)}]</p>
      <h3 className="mt-2 text-2xl font-bold text-primary md:text-3xl">{title}</h3>
      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
        {link ? (
          <TerminalLink href={link} className="text-lg">
            {company}
          </TerminalLink>
        ) : (
          <span className="text-lg">{company}</span>
        )}
        {location && <span className="font-mono text-sm text-muted">{location}</span>}
      </div>
      <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 leading-relaxed marker:text-primary/70">
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </li>
  )
}

export default function Experience() {
  const recent = EXPERIENCE.slice(0, RECENT_COUNT)
  const earlier = EXPERIENCE.slice(RECENT_COUNT)

  return (
    <section id="work" aria-labelledby="work-heading" className="wrap py-16 md:py-24">
      <SectionHeading id="work-heading" prompt="TYPE WORK.LOG">
        Technical Experience
      </SectionHeading>

      <ol className="space-y-12 border-l-2 border-dashed border-primary/30 pl-6 md:pl-10">
        {recent.map((exp) => (
          <Entry key={`${exp.company}-${exp.title}`} {...exp} />
        ))}

        {earlier.length > 0 && (
          <li>
            <details className="group">
              <summary className="inline-block cursor-pointer list-none py-2 font-crt text-xl text-phosphor uppercase transition-colors hover:text-primary">
                &gt; <span className="group-open:hidden">Show</span>
                <span className="hidden group-open:inline">Hide</span> earlier entries ({earlier.length})
              </summary>
              <ol className="mt-8 space-y-12">
                {earlier.map((exp) => (
                  <Entry key={`${exp.company}-${exp.title}`} {...exp} />
                ))}
              </ol>
            </details>
          </li>
        )}
      </ol>
    </section>
  )
}
