import { useEffect, useRef } from 'react'
import { useReducedMotion } from './useReducedMotion'

/**
 * Tilts a card in 3D toward the cursor and moves its light reflection with it.
 * Writes CSS variables only (--rx, --ry, --mx, --my); the stylesheet decides
 * how to use them. Inactive on touch and when reduced motion is requested.
 */
export function useTilt<T extends HTMLElement>(max = 5) {
  const ref = useRef<T>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || reduced || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const set = (rx: number, ry: number) => {
      el.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
      el.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
    }
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      set((0.5 - y) * max, (x - 0.5) * max)
      el.style.setProperty('--mx', `${x * 100}%`)
      el.style.setProperty('--my', `${y * 100}%`)
    }
    const onLeave = () => set(0, 0)

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      set(0, 0)
    }
  }, [reduced, max])

  return ref
}
