'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'

const option = 'font-crt text-2xl uppercase underline decoration-2 underline-offset-4 hover:text-primary'

/** The classic DOS "Abort, Retry, Fail?" with each word doing what it says. */
export default function RetryPrompt() {
  const router = useRouter()
  return (
    <p className="mt-8 flex flex-wrap items-baseline gap-x-3 font-crt text-2xl text-ink uppercase">
      <button type="button" className={option} onClick={() => router.back()}>
        Abort
      </button>
      ,
      <button type="button" className={option} onClick={() => window.location.reload()}>
        Retry
      </button>
      ,
      <Link href="/" className={option}>
        Fail
      </Link>
      ?
    </p>
  )
}
