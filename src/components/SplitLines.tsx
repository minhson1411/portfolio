import { useEffect, useRef } from 'react'
import { gsap } from '../lib/scroll'
import { useReducedMotion } from '../hooks/useReducedMotion'
import styles from './SplitLines.module.css'

/** One line that rises out of a mask. Used only for the name in the hero. */
export function SplitLines({ text, delay = 0 }: { text: string; delay?: number }) {
  const inner = useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner.current,
        { yPercent: 110 },
        { yPercent: 0, duration: 1.1, ease: 'power4.out', delay },
      )
    })
    return () => ctx.revert()
  }, [reduced, delay])

  return (
    <span className={styles.mask}>
      <span ref={inner} className={styles.inner}>
        {text}
      </span>
    </span>
  )
}
