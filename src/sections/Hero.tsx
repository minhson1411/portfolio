import { useEffect, useRef } from 'react'
import { site } from '../content/site'
import { SplitLines } from '../components/SplitLines'
import { HeroCanvas } from '../three/HeroCanvas'
import { gsap, ScrollTrigger, scrollTo } from '../lib/scroll'
import { viewState } from '../lib/viewState'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useMagnetic } from '../hooks/useMagnetic'
import styles from './Hero.module.css'

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const magnet = useMagnetic<HTMLAnchorElement>()

  useEffect(() => {
    const el = root.current
    if (!el) return

    // One trigger owns hero progress. The 3D scene reads it from viewState in
    // its own frame, so scrolling never re-renders React.
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom top',
      onUpdate: (self) => {
        viewState.heroProgress = self.progress
      },
    })

    if (reduced) return () => st.kill()

    const ctx = gsap.context(() => {
      gsap.to(`.${styles.copy}`, {
        yPercent: -14,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.6 },
      })
    }, el)

    return () => {
      st.kill()
      ctx.revert()
    }
  }, [reduced])

  return (
    <section ref={root} className={styles.hero} id="top" aria-labelledby="hero-title">
      <div className={styles.canvasFrame}>
        <HeroCanvas />
      </div>

      <div className={styles.copy}>
        <p className={`label ${styles.eyebrow}`}>
          <span>{site.role}</span>
          <span className={styles.dot} aria-hidden="true" />
          <span>{site.location}</span>
        </p>

        <h1 id="hero-title" className={`display ${styles.title}`}>
          <SplitLines text="Michael" className={styles.titleLine} delay={0.15} />
          <SplitLines text="Nguyen" className={styles.titleLine} delay={0.24} />
        </h1>

        <p className={styles.lede}>
          Over 5 years turning research into production — from deep learning and computer vision
          models to LLM-powered, multi-agent systems serving thousands of users.
        </p>

        <div className={styles.actions}>
          <a
            ref={magnet}
            href="#work"
            className={styles.primary}
            data-cursor="VIEW"
            onClick={(e) => {
              e.preventDefault()
              scrollTo('#work')
            }}
          >
            <span>Selected work</span>
            <span aria-hidden="true">↓</span>
          </a>
          <a
            href="#contact"
            className={styles.secondary}
            onClick={(e) => {
              e.preventDefault()
              scrollTo('#contact')
            }}
          >
            Get in touch
          </a>
        </div>
      </div>

      <div className={styles.meta} aria-hidden="true">
        <span className={styles.metaItem}>Agentic AI</span>
        <span className={styles.metaItem}>LLM / RAG</span>
        <span className={styles.metaItem}>Computer Vision</span>
      </div>
    </section>
  )
}
