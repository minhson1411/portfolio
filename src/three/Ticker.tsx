import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import { gsap } from '../lib/scroll'
import { dampPointer } from '../lib/pointer'
import { viewState } from '../lib/viewState'

/**
 * The Canvas runs on demand and is driven from GSAP's ticker, so Lenis,
 * ScrollTrigger and WebGL are all paced by one clock. Frames are skipped
 * entirely while the canvas is off screen.
 *
 * Demand rather than "never": R3F still owns resize, so the drawing buffer
 * tracks the element and DPR instead of staying at its default size.
 */
export function Ticker() {
  const invalidate = useThree((s) => s.invalidate)

  useEffect(() => {
    const tick = () => {
      dampPointer()
      if (viewState.canvasVisible) invalidate()
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [invalidate])

  return null
}
