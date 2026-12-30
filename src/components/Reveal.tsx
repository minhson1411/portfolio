import { useEffect, useRef, type ElementType, type ReactNode } from 'react'
import { gsap } from '../lib/scroll'
import { useReducedMotion } from '../hooks/useReducedMotion'

type Props = {
  children: ReactNode
  as?: ElementType
  className?: string
  /** Seconds of delay before this element starts. */
  delay?: number
  /** Stagger direct children instead of animating the element as one block. */
  stagger?: number
  /** Travel distance in px. */
  y?: number
  id?: string
}

/**
 * The single reveal primitive for the whole page. Everything that enters on
 * scroll goes through here, which is what keeps the motion feeling like one
 * system rather than a pile of independent effects.
 */
export function Reveal({
  children,
  as: Tag = 'div',
  className,
  delay = 0,
  stagger,
  y = 28,
  id,
}: Props) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (reduced) {
      gsap.set(el, { clearProps: 'all' })
      gsap.set(el.children, { clearProps: 'all' })
      return
    }

    const targets = stagger != null ? Array.from(el.children) : el
    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          delay,
          ease: 'power3.out',
          stagger: stagger ?? 0,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [reduced, delay, stagger, y])

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  )
}
