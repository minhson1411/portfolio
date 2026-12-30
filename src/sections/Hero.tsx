import { useEffect, useRef } from 'react'
import { site } from '../content/site'
import { featured } from '../content/projects'
import { SplitLines } from '../components/SplitLines'
import { HeroCanvas } from '../three/HeroCanvas'
import { gsap, ScrollTrigger, scrollTo } from '../lib/scroll'
import { viewState } from '../lib/viewState'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useMagnetic } from '../hooks/useMagnetic'
import styles from './Hero.module.css'

const notes = ['rag-platform', 'scorecard'].flatMap((id) => {
  const project = featured.find((p) => p.id === id)
  return project?.metric ? [{ id, title: project.title, ...project.metric }] : []
})

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const magnet = useMagnetic<HTMLAnchorElement>()

  useEffect(() => {
    const el = root.current
    if (!el || reduced) return

    // The 3D scene reads this inside its own frame, so scrolling never
    // re-renders React.
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom top',
      onUpdate: (self) => {
        viewState.heroProgress = self.progress
      },
    })
    const ctx = gsap.context(() => {
      gsap.to(`.${styles.ghost}`, {
        xPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.6 },
      })
      gsap.from(`.${styles.note}`, {
        opacity: 0,
        y: 24,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.9,
        stagger: 0.15,
      })
    }, el)

    return () => {
      st.kill()
      ctx.revert()
      viewState.heroProgress = 0
    }
  }, [reduced])

  return (
    <section ref={root} className={styles.hero} id="top" aria-labelledby="hero-title">
      <p className={styles.ghost} aria-hidden="true">
        {site.role}
      </p>

      <div className={`shell ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 id="hero-title" className={`display ${styles.title}`}>
            <SplitLines text="Michael" delay={0.1} /> <SplitLines text="Nguyen" delay={0.2} />
          </h1>
          <p className={styles.role}>
            {site.role}, {site.location}
          </p>
          <p className={styles.lede}>
            Over 5 years turning research into production — from deep learning and computer vision
            models to LLM-powered, multi-agent systems serving thousands of users.
          </p>
          <div className={styles.actions}>
            <a
              ref={magnet}
              href="#use-cases"
              className="btn btn-solid"
              onClick={(e) => {
                e.preventDefault()
                scrollTo('#use-cases')
              }}
            >
              See what I can automate
            </a>
            <a
              href="#contact"
              className="btn btn-glass glass"
              onClick={(e) => {
                e.preventDefault()
                scrollTo('#contact')
              }}
            >
              Get in touch
            </a>
          </div>
        </div>

        <div className={styles.stage}>
          <HeroCanvas />
          <ul className={styles.notes}>
            {notes.map((note) => (
              <li key={note.id} className={styles.note}>
                <strong>{note.value}</strong> {note.label}
                <span>{note.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
