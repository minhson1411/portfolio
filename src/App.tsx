import { useEffect, useState } from 'react'
import { Nav } from './components/Nav'
import { Cursor } from './components/Cursor'
import { Hero } from './sections/Hero'
import { Intro } from './sections/Intro'
import { Work } from './sections/Work'
import { Experience } from './sections/Experience'
import { Stack } from './sections/Stack'
import { Background } from './sections/Background'
import { Contact } from './sections/Contact'
import { initScroll, ScrollTrigger } from './lib/scroll'
import { initPointer } from './lib/pointer'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useDeviceTier } from './hooks/useDeviceTier'

export function App() {
  const reduced = useReducedMotion()
  const { finePointer } = useDeviceTier()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const stopScroll = initScroll()
    const stopPointer = initPointer()
    setReady(true)

    // Late-loading webfonts change every measurement on the page.
    document.fonts?.ready.then(() => ScrollTrigger.refresh())

    return () => {
      stopScroll()
      stopPointer()
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Nav />

      <main id="main">
        <Hero />
        <Intro />
        <Work />
        <Experience />
        <Stack />
        <Background />
        <Contact />
      </main>

      {/* Desktop-only, and never when the reader has asked for less motion. */}
      {ready && finePointer && !reduced && <Cursor />}
    </>
  )
}
