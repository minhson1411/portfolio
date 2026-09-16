import { useEffect, useRef } from 'react'
import { gsap } from '../lib/scroll'
import { useReducedMotion } from './useReducedMotion'
import { useDeviceTier } from './useDeviceTier'

/**
 * Pulls an element a little toward the cursor while the pointer is near it.
 * Attached only for fine pointers with motion allowed; the element's own
 * position and hit area are untouched, so keyboard and touch are unaffected.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.28) {
  const ref = useRef<T>(null)
  const reduced = useReducedMotion()
  const { finePointer } = useDeviceTier()

  useEffect(() => {
    const el = ref.current
    if (!el || reduced || !finePointer) return

    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' })
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      x((e.clientX - (r.left + r.width / 2)) * strength)
      y((e.clientY - (r.top + r.height / 2)) * strength)
    }
    const onLeave = () => {
      x(0)
      y(0)
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      gsap.set(el, { x: 0, y: 0 })
    }
  }, [reduced, finePointer, strength])

  return ref
}
