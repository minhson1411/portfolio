import { useEffect } from 'react'
import { Nav } from './components/Nav'
import { Hero } from './sections/Hero'
import { Intro } from './sections/Intro'
import { Systems } from './sections/Systems'
import { UseCases } from './sections/UseCases'
import { Work } from './sections/Work'
import { Experience } from './sections/Experience'
import { Stack } from './sections/Stack'
import { Background } from './sections/Background'
import { Contact } from './sections/Contact'
import { initScroll, ScrollTrigger } from './lib/scroll'
import { initPointer } from './lib/pointer'

export function App() {
  useEffect(() => {
    const stopScroll = initScroll()
    const stopPointer = initPointer()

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
      <main id="main" tabIndex={-1}>
        <Hero />
        <Intro />
        <Systems />
        <UseCases />
        <Work />
        <Experience />
        <Stack />
        <Background />
        <Contact />
      </main>
    </>
  )
}
