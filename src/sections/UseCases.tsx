import { useEffect, useRef, useState } from 'react'
import { process, trust, useCases, type Beat } from '../content/useCases'
import { SectionHead } from '../components/SectionHead'
import { Reveal } from '../components/Reveal'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { enquire } from '../lib/enquiry'
import styles from './UseCases.module.css'

const dayShare = (time: string) => {
  const [h, m] = time.split(':').map(Number)
  return (h + m / 60) / 24
}
/** Long enough to read the line before the next one appears. */
const pause = (beat: Beat) => 650 + beat.text.length * (beat.kind === 'work' ? 9 : 14)

/**
 * A day with agents on duty. Picking a moment plays its scenario: the
 * conversation on one side, the agents' work on the other, in step. Lines that
 * have not played yet are only transparent, so nothing on the page jumps and
 * screen readers get the whole scenario at once.
 */
export function UseCases() {
  const reduced = useReducedMotion()
  const stage = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [shown, setShown] = useState(0)
  const [visible, setVisible] = useState(false)

  const current = useCases[index]
  const { beats } = current
  const played = reduced ? beats.length : shown
  const done = played >= beats.length
  const share = dayShare(current.time)

  // Play only while someone can see it.
  useEffect(() => {
    if (!stage.current) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      rootMargin: '-25% 0px -25% 0px',
    })
    io.observe(stage.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || done) return
    const wait = shown === 0 ? 350 : pause(beats[shown - 1])
    const id = window.setTimeout(() => setShown((n) => n + 1), wait)
    return () => window.clearTimeout(id)
  }, [visible, done, shown, beats])

  const pick = (i: number) => {
    setIndex(i)
    setShown(0)
  }

  const row = (beat: Beat, i: number) => ({
    key: `${current.id}-${i}`,
    'data-kind': beat.kind,
    'data-shown': i < played || undefined,
    'data-latest': (i === played - 1 && !done) || undefined,
  })
  const lines = beats.map((beat, i) => ({ beat, i }))

  return (
    <section className={`section ${styles.cases}`} id="use-cases" aria-labelledby="use-cases-title">
      <div className="shell">
        <SectionHead title="Your business, awake all day and night." id="use-cases-title">
          Pick a moment and watch an agent team handle it. These are example scenarios with made-up
          customers, to show what I can build for you.
        </SectionHead>

        <div className={styles.day} aria-hidden="true">
          <span
            className={styles.sun}
            data-night={share < 0.25 || share > 0.77 || undefined}
            style={{ left: `${share * 100}%`, top: `${50 + Math.cos(share * Math.PI * 2) * 27}%` }}
          />
          <svg viewBox="0 0 240 100" preserveAspectRatio="none">
            <path d="M0 77C40 77 80 23 120 23S200 77 240 77" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        <div className={styles.picker} role="group" aria-label="Choose a moment in the day">
          {useCases.map((item, i) => (
            <button key={item.id} type="button" aria-pressed={i === index} onClick={() => pick(i)}>
              <span>{item.time}</span>
              {item.name}
            </button>
          ))}
        </div>

        <div className={styles.scenario}>
          <div className={styles.about}>
            <h3 className={styles.title}>{current.title}</h3>
            <p className={styles.body}>{current.body}</p>
            <h4>Works with</h4>
            <ul className="chips">
              {current.connects.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <h4>When a person takes over</h4>
            <p className={styles.handover}>{current.handover}</p>
            <button
              type="button"
              className={`btn btn-solid ${styles.ask}`}
              onClick={() => enquire(current.name)}
            >
              Ask about this use case
            </button>
          </div>

          <div ref={stage} className={`glass ${styles.stage}`}>
            <div className={styles.chat}>
              <h4>{current.view}</h4>
              <ol>
                {lines
                  .filter(({ beat }) => beat.kind !== 'work')
                  .map(({ beat, i }) => {
                    const { key, ...props } = row(beat, i)
                    return (
                      <li key={key} {...props}>
                        <span>{beat.name}</span>
                        <p>{beat.text}</p>
                      </li>
                    )
                  })}
              </ol>
            </div>
            <div className={styles.work}>
              <h4>What the agents do</h4>
              <ol>
                {lines
                  .filter(({ beat }) => beat.kind === 'work')
                  .map(({ beat, i }) => {
                    const { key, ...props } = row(beat, i)
                    return (
                      <li key={key} {...props}>
                        <strong>{beat.name}</strong>
                        <p>{beat.text}</p>
                      </li>
                    )
                  })}
              </ol>
              {!reduced && (
                <button
                  type="button"
                  className={`text-link ${styles.replay}`}
                  onClick={() => setShown(done ? 0 : beats.length)}
                >
                  {done ? 'Play again' : 'Skip to the end'}
                </button>
              )}
            </div>
          </div>
        </div>

        <Reveal className={styles.why}>
          <h3 className={styles.title}>Why you can trust it with your customers</h3>
          <dl>
            {trust.map((item) => (
              <div key={item.claim}>
                <dt>{item.claim}</dt>
                <dd>{item.proof}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className={styles.start}>
          <h3 className={styles.title}>How we would start</h3>
          <ol>
            {process.map((step, i) => (
              <li key={step.title}>
                <span aria-hidden="true">{i + 1}</span>
                <h4>{step.title}</h4>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <button type="button" className="btn btn-solid" onClick={() => enquire('')}>
            Tell me about your workflow
          </button>
        </Reveal>
      </div>
    </section>
  )
}
