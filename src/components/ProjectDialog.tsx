'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'

import { TitleBar } from '@/components/TerminalWindow'

/**
 * Native <dialog> shown over the home page when a project tile is clicked
 * (intercepted route), framed as a terminal window. Escape, the title-bar ×
 * and a backdrop click all close it, which steps the URL back.
 */
export default function ProjectDialog({ title, children }: { title: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const router = useRouter()

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      onClose={() => router.back()}
      onClick={(event) => {
        if (event.target === ref.current) ref.current.close()
      }}
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[min(52rem,calc(100%-1.5rem))] max-w-none animate-slide-up overflow-y-auto overscroll-contain border-2 border-primary bg-surface p-0 text-ink shadow-offset-lg"
    >
      <TitleBar
        title={title}
        className="sticky top-0 z-10 pr-0"
        action={
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close project"
            className="grid size-11 shrink-0 place-items-center text-3xl leading-none text-black transition-colors hover:bg-black hover:text-primary"
          >
            <span aria-hidden="true">×</span>
          </button>
        }
      />
      <div className="px-5 pt-8 pb-10 md:px-10 md:pb-12">{children}</div>
    </dialog>
  )
}
