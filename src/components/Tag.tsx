type Props = {
  children: React.ReactNode
  variant?: 'solid' | 'dashed'
}

/** Bracketed terminal tag. Solid = daily driver, dashed = familiar. */
export default function Tag({ children, variant = 'solid' }: Props) {
  const look =
    variant === 'solid'
      ? 'border-primary bg-primary text-black'
      : 'border-dashed border-ink/30 text-muted'
  return (
    <span className={`inline-flex items-center gap-1 border-2 px-2 py-0.5 font-crt text-[1.375rem] leading-tight ${look}`}>
      <span aria-hidden="true">[</span>
      {children}
      <span aria-hidden="true">]</span>
    </span>
  )
}
