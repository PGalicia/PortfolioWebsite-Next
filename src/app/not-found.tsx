import Prompt from '@/components/Prompt'
import RetryPrompt from '@/components/RetryPrompt'

export default function NotFound() {
  return (
    <main id="main" className="wrap flex min-h-[60svh] flex-col justify-center py-16">
      <Prompt>OPEN PAGE</Prompt>
      <h1 className="mt-3 font-crt text-5xl leading-none text-primary text-shadow-glow md:text-7xl">
        ERROR 404: FILE NOT FOUND
      </h1>
      <p className="mt-4 text-lg text-muted">
        Abort goes back a page, Retry reloads, Fail takes you to the home page.
      </p>
      <RetryPrompt />
    </main>
  )
}
