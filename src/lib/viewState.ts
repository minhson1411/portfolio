/**
 * Cross-cutting animation state that must not cause React renders.
 * Written by ScrollTrigger callbacks, read inside animation frames.
 */
export const viewState = {
  /** 0 at the top of the hero, 1 when the hero has fully left. */
  heroProgress: 0,
  /** Whether the WebGL canvas is currently on screen. */
  canvasVisible: true,
  /** Whether the agent-systems canvas is on screen. */
  systemsVisible: false,
  /** Position in the agent-systems section: 0 is the first system, 4 the last. */
  systemsMode: 0,
  /** How open the avatar's mouth is, 0 to 1. Null while it is not talking. */
  readMouth: null as (() => number) | null,
}
