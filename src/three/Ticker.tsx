import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { gsap } from '../lib/scroll'
import { dampPointer } from '../lib/pointer'

/**
 * The Canvas runs on demand and is driven from GSAP's ticker, so Lenis,
 * ScrollTrigger and WebGL are all paced by one clock. Frames are skipped
 * entirely while the canvas is off screen.
 *
 * Demand rather than "never": R3F still owns resize, so the drawing buffer
 * tracks the element and DPR instead of staying at its default size.
 */
export function Ticker({ visible }: { visible: () => boolean }) {
  const invalidate = useThree((s) => s.invalidate)

  useEffect(() => {
    const tick = () => {
      if (!visible()) return
      dampPointer()
      invalidate()
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
    // `visible` only reads shared state, so its identity does not matter.
  }, [invalidate])

  return null
}
