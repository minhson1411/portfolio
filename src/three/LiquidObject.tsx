import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { pointer } from '../lib/pointer'
import { viewState } from '../lib/viewState'
import vertexShader from './shaders/liquid.vert.glsl'
import fragmentShader from './shaders/liquid.frag.glsl'

type Props = {
  detail: number
  reducedMotion: boolean
}

const PALETTE = {
  ink: new THREE.Color('#15151a'),
  rim: new THREE.Color('#7e7a86'),
  sheen: new THREE.Color('#c9a68e'),
  ground: new THREE.Color('#f7f6f3'),
}

export function LiquidObject({ detail, reducedMotion }: Props) {
  const mesh = useRef<THREE.Mesh>(null)
  const material = useRef<THREE.ShaderMaterial>(null)

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAmp: { value: 0.30 },
      uFreq: { value: 0.62 },
      uWarp: { value: 0.42 },
      uBulge: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector3(0, 0, 1) },
      uInk: { value: PALETTE.ink },
      uRim: { value: PALETTE.rim },
      uSheen: { value: PALETTE.sheen },
      uGround: { value: PALETTE.ground },
    }),
    [],
  )

  // The icosahedron is the right base for this: uniform triangle density means
  // the displacement reads evenly, with none of the pole pinching a UV sphere
  // would give at the top and bottom of a deforming surface.
  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1, detail), [detail])

  useFrame((_, delta) => {
    const mat = material.current
    if (!mat || !mesh.current) return

    const dt = Math.min(delta, 1 / 30)

    if (!reducedMotion) {
      mat.uniforms.uTime.value += dt
    }

    // Pointer influence is damped here rather than at the event, so the object
    // trails the cursor with weight instead of snapping to it.
    const target = pointer.active ? 1 : 0
    mat.uniforms.uBulge.value += (target * 0.12 - mat.uniforms.uBulge.value) * dt * 2.4

    const dir = mat.uniforms.uPointer.value as THREE.Vector3
    dir.x += (pointer.smoothX - dir.x) * dt * 3
    dir.y += (pointer.smoothY - dir.y) * dt * 3
    dir.z = 0.85
    dir.normalize()

    const p = viewState.heroProgress
    mat.uniforms.uScroll.value += (p - mat.uniforms.uScroll.value) * dt * 4

    // Slow axial drift plus a scroll-linked tilt: the mass keeps turning as the
    // reader moves down the page, which is what ties the scene to the scroll.
    if (!reducedMotion) {
      mesh.current.rotation.y += dt * 0.08
    }
    mesh.current.rotation.x = -0.18 + p * 0.5
    mesh.current.position.y = p * 0.45
    mesh.current.scale.setScalar(1 - p * 0.12)
  })

  return (
    <mesh ref={mesh} geometry={geometry}>
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  )
}
