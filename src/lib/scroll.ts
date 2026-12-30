import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null

/**
 * One scroll source and one RAF loop for the whole app.
 *
 * Lenis owns the scroll position, GSAP's ticker drives Lenis, and ScrollTrigger
 * is told to read from Lenis. R3F is subscribed to the same tick elsewhere, so
 * there is never more than one requestAnimationFrame callback running.
 */
export function initScroll(): () => void {
  if (prefersReducedMotion()) {
    // Native scrolling only; ScrollTrigger still works off the document.
    ScrollTrigger.refresh()
    return () => {}
  }

  lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    // Native momentum on touch feels better than an emulated one.
    syncTouch: false,
  })

  lenis.on('scroll', ScrollTrigger.update)

  const tick = (time: number) => lenis?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  ScrollTrigger.refresh()

  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollTo(target: string | HTMLElement, center = false) {
  if (lenis) {
    const height = center && typeof target !== 'string' ? target.offsetHeight : window.innerHeight
    lenis.scrollTo(target, { offset: (height - window.innerHeight) / 2, duration: 1.2, force: true })
    return
  }
  const el = typeof target === 'string' ? document.querySelector(target) : target
  el?.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: center ? 'center' : 'start',
  })
}

export { gsap, ScrollTrigger }
