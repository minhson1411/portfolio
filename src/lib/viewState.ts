/**
 * Cross-cutting animation state that must not cause React renders.
 * Written by ScrollTrigger callbacks, read inside animation frames.
 */
export const viewState = {
  /** 0 at the top of the hero, 1 when the hero has fully left. */
  heroProgress: 0,
  /** Whether the WebGL canvas is currently on screen. */
  canvasVisible: true,
}
