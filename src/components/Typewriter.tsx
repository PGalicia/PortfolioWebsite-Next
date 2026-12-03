'use client'

import { useEffect, useRef, useState } from 'react'

type Props = {
  words: string[]
}

/**
 * Loops through the phrases with a block cursor. A pause control satisfies WCAG 2.2.2
 * (motion longer than 5s). Under reduced motion it shows the first phrase and no control.
 * Screen readers get the full list as plain text.
 */
export default function Typewriter({ words }: Props) {
  const [text, setText] = useState('')
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  // Position survives pause/resume so typing continues mid-word.
  const pos = useRef({ word: 0, char: 0, deleting: false })

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let timer: ReturnType<typeof setTimeout>

    if (reduce) {
      timer = setTimeout(() => {
        setReduced(true)
        setText(words[0])
      }, 0)
      return () => clearTimeout(timer)
    }
    if (paused) return

    const tick = () => {
      const p = pos.current
      const word = words[p.word]

      if (!p.deleting) {
        p.char += 1
        setText(word.slice(0, p.char))
        if (p.char >= word.length) {
          p.deleting = true
          timer = setTimeout(tick, 1400)
          return
        }
        timer = setTimeout(tick, 45)
      } else {
        p.char -= 1
        setText(word.slice(0, p.char))
        if (p.char <= 0) {
          p.deleting = false
          p.word = (p.word + 1) % words.length
          timer = setTimeout(tick, 300)
          return
        }
        timer = setTimeout(tick, 25)
      }
    }

    timer = setTimeout(tick, pos.current.char === 0 && pos.current.word === 0 ? 700 : 150)
    return () => clearTimeout(timer)
  }, [words, paused])

  return (
    <>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true" className="col-span-2 row-start-2 min-h-[1lh] min-w-0 sm:flex-1">
        {text}
        <span
          className={`ml-1 inline-block h-[0.8em] w-[0.5em] translate-y-[0.08em] bg-primary ${paused || reduced ? '' : 'animate-blink'}`}
        />
      </span>
      {!reduced && (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-label={paused ? 'Play typing animation' : 'Pause typing animation'}
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center self-center justify-self-end col-start-2 row-start-1 font-crt text-xl leading-none text-muted transition-colors hover:text-primary"
        >
          <span aria-hidden="true">{paused ? '[ ▶ ]' : '[ ❚❚ ]'}</span>
        </button>
      )}
    </>
  )
}
