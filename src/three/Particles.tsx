import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { pointer } from '../lib/pointer'
import { viewState } from '../lib/viewState'

/**
 * A thin field of motes orbiting the mass. Deliberately sparse — it should read
 * as suspended matter around the object, not as a particle demo.
 */
export function Particles({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const points = useRef<THREE.Points>(null)

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      // Fibonacci sphere, then pushed out to a shell so the motes sit around
      // the object rather than inside it.
      const t = i / count
      const phi = Math.acos(1 - 2 * t)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const r = 1.5 + Math.random() * 1.1

      positions[i * 3] = Math.cos(theta) * Math.sin(phi) * r
      positions[i * 3 + 1] = Math.sin(theta) * Math.sin(phi) * r
      positions[i * 3 + 2] = Math.cos(phi) * r
      scales[i] = 0.5 + Math.random() * 0.5
    }

    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    g.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
    return g
  }, [count])

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: new THREE.Color('#57535c'),
        size: 0.012,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      }),
    [],
  )

  useFrame((_, delta) => {
    if (!points.current) return
    const dt = Math.min(delta, 1 / 30)
    if (!reducedMotion) {
      points.current.rotation.y -= dt * 0.035
      points.current.rotation.z += dt * 0.012
    }
    points.current.rotation.x = pointer.smoothY * 0.12
    material.opacity = 0.55 * (1 - viewState.heroProgress * 0.8)
  })

  return <points ref={points} geometry={geometry} material={material} />
}
