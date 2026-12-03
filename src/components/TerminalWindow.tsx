type TitleBarProps = {
  title: string
  /** Replaces the decorative window controls, e.g. a real close button. */
  action?: React.ReactNode
  className?: string
}

/** Inverted amber title bar: "[ about.txt ]  ─ □ ×". */
export function TitleBar({ title, action, className = '' }: TitleBarProps) {
  return (
    <div
      className={`flex min-h-9 items-center justify-between gap-3 bg-primary px-3 font-crt text-xl leading-none text-black ${className}`}
    >
      <span className="truncate" translate="no">
        [ {title} ]
      </span>
      {action ?? (
        <span aria-hidden="true" className="shrink-0 tracking-[0.3em]">
          ─□×
        </span>
      )}
    </div>
  )
}

type Props = {
  title: string
  children: React.ReactNode
  className?: string
  bodyClassName?: string
}

/** A retro terminal window: amber frame, title bar, green offset shadow. */
export default function TerminalWindow({
  title,
  children,
  className = 'shadow-offset-lg',
  bodyClassName = 'p-5 md:p-8',
}: Props) {
  return (
    <div className={`border-2 border-primary bg-surface ${className}`}>
      <TitleBar title={title} />
      <div className={bodyClassName}>{children}</div>
    </div>
  )
}
