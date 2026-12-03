import SectionHeading from '@/components/SectionHeading'
import Tag from '@/components/Tag'
import { TOOLBOX } from '@/constants/Toolbox'

export default function Toolbox() {
  return (
    <section id="toolbox" aria-labelledby="toolbox-heading" className="wrap py-16 md:py-24">
      <SectionHeading id="toolbox-heading" prompt="DIR TOOLBOX">
        My Toolbox
      </SectionHeading>

      <p className="-mt-4 mb-10 flex flex-wrap gap-x-6 gap-y-1 font-crt text-xl text-muted uppercase">
        <span>
          <span aria-hidden="true" className="text-primary">■</span> Use daily
        </span>
        <span>
          <span aria-hidden="true">□</span> Familiar with
        </span>
      </p>

      <div className="space-y-10">
        {TOOLBOX.map(({ title, list }) => {
          const pro = list.filter((item) => item.isPro)
          const other = list.filter((item) => !item.isPro)
          return (
            <div key={title}>
              <h3 className="mb-4 text-2xl font-bold md:text-3xl">{title}</h3>
              <ul className="flex flex-wrap gap-2" aria-label={`${title}: use daily`}>
                {pro.map(({ skill }) => (
                  <li key={skill}>
                    <Tag>{skill}</Tag>
                  </li>
                ))}
              </ul>
              {other.length > 0 && (
                <ul className="mt-2 flex flex-wrap gap-2" aria-label={`${title}: familiar with`}>
                  {other.map(({ skill }) => (
                    <li key={skill}>
                      <Tag variant="dashed">{skill}</Tag>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
