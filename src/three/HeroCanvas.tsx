import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { site } from '../content/site'
import { useDeviceTier } from '../hooks/useDeviceTier'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { viewState } from '../lib/viewState'
import styles from './HeroCanvas.module.css'

const AgentScene = lazy(() => import('./AgentScene'))

/**
 * The portrait, plus the 3D system around it when the device can run one.
 * Without WebGL the portrait and its glow stand on their own.
 */
export function HeroCanvas() {
  const profile = useDeviceTier()
  const reducedMotion = useReducedMotion()
  const host = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const [ready, setReady] = useState(false)

  const enabled = profile.tier !== 'none'

  // Wait for an idle moment so WebGL never competes with first paint.
  useEffect(() => {
    if (!enabled) return
    if (window.requestIdleCallback) {
      const id = window.requestIdleCallback(() => setMounted(true), { timeout: 1500 })
      return () => window.cancelIdleCallback(id)
    }
    const id = window.setTimeout(() => setMounted(true), 200)
    return () => window.clearTimeout(id)
  }, [enabled])

  // Stop rendering frames while the scene is off screen.
  useEffect(() => {
    const el = host.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        viewState.canvasVisible = entry.isIntersecting
      },
      { rootMargin: '10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={host} className={styles.host}>
      <img
        src={site.portrait}
        alt={`Portrait of ${site.name}`}
        className={styles.portrait}
        width={881}
        height={1025}
        decoding="async"
      />
      {enabled && mounted && (
        <Suspense fallback={null}>
          <div className={styles.canvas} data-ready={ready || undefined}>
            <AgentScene
              profile={profile}
              reducedMotion={reducedMotion}
              portrait={site.portrait}
              onReady={() => setReady(true)}
            />
          </div>
        </Suspense>
      )}
    </div>
  )
}
