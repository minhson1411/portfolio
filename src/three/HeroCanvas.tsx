import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { useDeviceTier } from '../hooks/useDeviceTier'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { viewState } from '../lib/viewState'
import styles from './HeroCanvas.module.css'

const LiquidScene = lazy(() => import('./LiquidScene'))

/**
 * Owns the decision of whether the 3D layer runs at all, and keeps a styled
 * static fallback for the cases where it must not: no WebGL, or reduced motion.
 */
export function HeroCanvas() {
  const profile = useDeviceTier()
  const reducedMotion = useReducedMotion()
  const host = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  const enabled = profile.tier !== 'none'

  // Defer mounting the scene until the browser is idle, so the WebGL context
  // and shader compile never compete with first contentful paint.
  useEffect(() => {
    if (!enabled) return
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number }
    const schedule = w.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200))
    const id = schedule(() => setMounted(true))
    return () => clearTimeout(id as number)
  }, [enabled])

  // Stop advancing frames the moment the canvas leaves the viewport.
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
    <div ref={host} className={styles.host} data-ready={mounted || undefined}>
      <div className={styles.fallback} aria-hidden="true" />
      {enabled && mounted && (
        <Suspense fallback={null}>
          <div className={styles.canvas}>
            <LiquidScene profile={profile} reducedMotion={reducedMotion} />
          </div>
        </Suspense>
      )}
    </div>
  )
}
