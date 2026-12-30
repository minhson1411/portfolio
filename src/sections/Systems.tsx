import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { systems } from '../content/systems'
import { AvatarDemo } from '../components/AvatarDemo'
import { SectionHead } from '../components/SectionHead'
import { useDeviceTier } from '../hooks/useDeviceTier'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { ScrollTrigger, scrollTo } from '../lib/scroll'
import { viewState } from '../lib/viewState'
import styles from './Systems.module.css'

const SystemsScene = lazy(() => import('../three/SystemsScene'))
const last = systems.length - 1

/**
 * Five kinds of agent system, one 3D stage. The stage sticks while the copy
 * scrolls past, and the scroll position decides which system it shows. Without
 * WebGL the copy stands alone as a plain list.
 */
export function Systems() {
  const profile = useDeviceTier()
  const reduced = useReducedMotion()
  const track = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLOListElement>(null)
  const [near, setNear] = useState(false)
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState(0)
  const flat = profile.tier === 'none'

  // Load the scene shortly before it is needed; draw only while it is on screen.
  useEffect(() => {
    const el = track.current
    if (!el || flat) return
    const load = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), {
      rootMargin: '100% 0px',
    })
    const show = new IntersectionObserver(([e]) => {
      viewState.systemsVisible = e.isIntersecting
    })
    load.observe(el)
    show.observe(el)
    return () => {
      load.disconnect()
      show.disconnect()
      viewState.systemsVisible = false
    }
  }, [flat])

  useEffect(() => {
    const el = track.current
    if (!el || flat) return
    const update = () => {
      const step = el.offsetHeight / systems.length
      const middle = window.innerHeight / 2 - el.getBoundingClientRect().top
      const at = Math.min(last, Math.max(0, middle / step - 0.5))
      const i = Math.floor(at)
      // Hold each system while its copy is being read; change in between.
      const f = Math.min(1, Math.max(0, (at - i - 0.28) / 0.44))
      viewState.systemsMode = reduced ? Math.round(at) : i + f
      setActive(Math.round(at))
    }
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: update,
      onRefresh: update,
    })
    update()
    return () => st.kill()
  }, [flat, reduced])

  const jump = (i: number) => {
    const el = list.current?.children[i]
    if (el instanceof HTMLElement) scrollTo(el, true)
  }

  return (
    <section className={`section ${styles.systems}`} id="agents" aria-labelledby="agents-title">
      <div className="shell">
        <SectionHead title="Agents that listen, read and act." id="agents-title">
          AI systems built around one idea: a master agent in charge of specialists.
        </SectionHead>
      </div>

      <div ref={track} className={styles.track} data-flat={flat || undefined}>
        {!flat && (
          <div className={styles.stage}>
            <div className={styles.canvas} data-ready={ready || undefined}>
              {near && (
                <Suspense fallback={null}>
                  <SystemsScene profile={profile} reducedMotion={reduced} onReady={() => setReady(true)} />
                </Suspense>
              )}
            </div>
            <div className={`glass ${styles.switcher}`} role="group" aria-label="Choose a system">
              {systems.map((system, i) => (
                <button
                  key={system.id}
                  type="button"
                  aria-current={i === active ? 'true' : undefined}
                  onClick={() => jump(i)}
                >
                  {system.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <ol ref={list} className={styles.steps}>
          {/* The avatar is only worth describing when it can be drawn. */}
          {systems.filter((system) => !flat || system.id !== 'avatar').map((system) => (
            <li key={system.id} className={styles.step}>
              <div className={`shell ${styles.inner}`}>
                <div className={styles.copy} data-system={system.id}>
                  <h3 className={styles.title}>{system.title}</h3>
                  <p className={styles.body}>{system.body}</p>
                  {system.id === 'avatar' && <AvatarDemo />}
                  <p className={styles.proof}>{system.proof}</p>
                  <ul className="chips" aria-label="Technologies">
                    {system.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
