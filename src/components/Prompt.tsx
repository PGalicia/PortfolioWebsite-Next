type Props = {
  children: React.ReactNode
  className?: string
  /** Hidden from screen readers unless the line carries real information. */
  decorative?: boolean
}

/** A static DOS-style prompt line, e.g. C:\PATRICK> CD PROJECTS. */
export default function Prompt({ children, className = '', decorative = true }: Props) {
  return (
    <p aria-hidden={decorative || undefined} className={`font-crt text-xl text-phosphor ${className}`}>
      <span aria-hidden="true">C:\PATRICK&gt; </span>
      {children}
    </p>
  )
}
