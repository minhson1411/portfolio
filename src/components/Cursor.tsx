import { useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/scroll'
import styles from './Cursor.module.css'

/**
 * Desktop-only cursor. Mounted only for fine pointers with motion allowed, and
 * it never replaces the native cursor — the OS cursor stays visible so nothing
 * about normal usability or accessibility changes. Elements opt in with
 * `data-cursor="VIEW"`.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string | null>(null)

  useEffect(() => {
    const el = dot.current
    if (!el) return

    const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' })
    const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' })

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x(e.clientX)
      y(e.clientY)
    }

    const onOver = (e: PointerEvent) => {
      const target = (e.target as HTMLElement)?.closest?.('[data-cursor]') as HTMLElement | null
      setLabel(target?.dataset.cursor ?? null)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
    }
  }, [])

  return (
    <div ref={dot} className={styles.cursor} data-active={label ? '' : undefined} aria-hidden="true">
      <span className={styles.label}>{label}</span>
    </div>
  )
}
