import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { LiquidObject } from './LiquidObject'
import { Particles } from './Particles'
import { Ticker } from './Ticker'
import type { DeviceProfile } from '../hooks/useDeviceTier'

type Props = {
  profile: DeviceProfile
  reducedMotion: boolean
}

/**
 * Default-exported so it can be code-split: `three` is the largest dependency
 * in the app and must not be in the critical path for first paint.
 */
export default function LiquidScene({ profile, reducedMotion }: Props) {
  return (
    <Canvas
      // Driven from the shared GSAP ticker (see <Ticker />).
      frameloop="demand"
      dpr={profile.dpr}
      gl={{
        antialias: profile.tier === 'high',
        alpha: false,
        powerPreference: 'high-performance',
        stencil: false,
        depth: true,
      }}
      camera={{ position: [0, 0, 4.5], fov: 36, near: 0.1, far: 12 }}
      onCreated={({ gl }) => {
        gl.setClearColor(new THREE.Color('#f7f6f3'), 1)
      }}
      aria-hidden="true"
    >
      <Ticker />
      <LiquidObject detail={profile.detail} reducedMotion={reducedMotion} />
      {profile.particles > 0 && (
        <Particles count={profile.particles} reducedMotion={reducedMotion} />
      )}
    </Canvas>
  )
}
