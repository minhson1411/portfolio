import { useEffect, useState } from 'react'

export type Tier = 'none' | 'low' | 'mid' | 'high'

export type DeviceProfile = {
  tier: Tier
  /** Icosahedron subdivision for the liquid object. */
  detail: number
  /** Upper bound for the renderer's device pixel ratio. */
  dpr: [number, number]
  /** Particle count around the object. */
  particles: number
  /** Whether the pointer is fine enough for cursor/hover affordances. */
  finePointer: boolean
}

const PROFILES: Record<Exclude<Tier, 'none'>, Omit<DeviceProfile, 'tier' | 'finePointer'>> = {
  low: { detail: 24, dpr: [1, 1], particles: 0 },
  mid: { detail: 48, dpr: [1, 1.5], particles: 90 },
  high: { detail: 96, dpr: [1, 1.75], particles: 180 },
}

function webglSupported(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGL2RenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    )
  } catch {
    return false
  }
}

/**
 * Gates visual complexity on actual device capability rather than viewport
 * width — a narrow window on a desktop GPU should not be downgraded, and a
 * large tablet with a weak GPU should be.
 */
function detect(): DeviceProfile {
  const finePointer =
    typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

  if (typeof window === 'undefined' || !webglSupported()) {
    return { tier: 'none', detail: 0, dpr: [1, 1], particles: 0, finePointer: false }
  }

  const nav = navigator as Navigator & { deviceMemory?: number; hardwareConcurrency?: number }
  const memory = nav.deviceMemory ?? (finePointer ? 8 : 4)
  const cores = nav.hardwareConcurrency ?? 4

  let tier: Exclude<Tier, 'none'> = 'mid'
  if (memory <= 4 || cores <= 4) tier = 'low'
  if (memory >= 8 && cores >= 8 && finePointer) tier = 'high'

  return { tier, finePointer, ...PROFILES[tier] }
}

export function useDeviceTier(): DeviceProfile {
  // Start conservative: upgrade after mount once we can measure.
  const [profile, setProfile] = useState<DeviceProfile>(() => ({
    tier: 'low',
    finePointer: false,
    ...PROFILES.low,
  }))

  useEffect(() => {
    setProfile(detect())
  }, [])

  return profile
}
