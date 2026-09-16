import { useEffect, useRef } from 'react'
import { gsap } from '../lib/scroll'
import { useReducedMotion } from '../hooks/useReducedMotion'
import styles from './SplitLines.module.css'

/**
 * Word-level reveal with a mask, used only for the hero statement. Each word
 * keeps its own inline-block so wrapping stays natural at every width and the
 * text is still selectable and readable by assistive tech (the full string is
 * exposed via aria-label, the pieces are hidden).
 */
export function SplitLines({
  text,
  className,
  delay = 0,
  as: Tag = 'span',
}: {
  text: string
  className?: string
  delay?: number
  as?: 'span' | 'h1' | 'h2' | 'p'
}) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const words = text.split(' ')

  useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    const inner = el.querySelectorAll(`.${styles.inner}`)
    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { yPercent: 110 },
        { yPercent: 0, duration: 1.1, ease: 'power4.out', stagger: 0.045, delay },
      )
    }, el)
    return () => ctx.revert()
  }, [reduced, delay, text])

  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className={styles.mask} aria-hidden="true">
          <span className={styles.inner}>{word}</span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
