/**
 * A single global pointer tracker. Components read from the shared object in
 * their own animation frame, so pointer movement never triggers a React render.
 */
export const pointer = {
  /** Normalised to -1..1, origin at viewport centre. */
  x: 0,
  y: 0,
  /** Damped follower, used for anything that should feel weighted. */
  smoothX: 0,
  smoothY: 0,
  /** True once the user has actually moved a fine pointer. */
  active: false,
}

let listening = false

export function initPointer(): () => void {
  if (listening) return () => {}
  listening = true

  const onMove = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
    if (e.pointerType === 'mouse') pointer.active = true
  }
  const onLeave = () => {
    pointer.active = false
    pointer.x = 0
    pointer.y = 0
  }

  window.addEventListener('pointermove', onMove, { passive: true })
  document.addEventListener('pointerleave', onLeave)

  return () => {
    listening = false
    window.removeEventListener('pointermove', onMove)
    document.removeEventListener('pointerleave', onLeave)
  }
}

/** Advance the damped follower. Call once per frame from a single owner. */
export function dampPointer(lambda = 0.08) {
  pointer.smoothX += (pointer.x - pointer.smoothX) * lambda
  pointer.smoothY += (pointer.y - pointer.smoothY) * lambda
}
