import Prompt from '@/components/Prompt'

type Props = {
  id: string
  children: React.ReactNode
  /** DOS command shown above the heading, e.g. "CD PROJECTS". */
  prompt?: string
}

export default function SectionHeading({ id, children, prompt }: Props) {
  return (
    <div className="mb-10 md:mb-12">
      {prompt && <Prompt className="mb-2">{prompt}</Prompt>}
      <h2
        id={id}
        className="text-5xl font-semibold tracking-tight text-balance text-primary text-shadow-glow-label md:text-6xl"
      >
        {children}.
      </h2>
    </div>
  )
}
