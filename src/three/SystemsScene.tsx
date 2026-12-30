import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { pointer } from '../lib/pointer'
import { viewState } from '../lib/viewState'
import type { DeviceProfile } from '../hooks/useDeviceTier'
import { orbFragment, orbVertex, useLabel } from './parts'
import { AGENTS, CORE, FLOW, buildShapes, type V3 } from './systemShapes'
import { Ticker } from './Ticker'

/**
 * One cloud of points that becomes each system in turn. The master agent is the
 * one solid object that stays on stage throughout.
 */
const PERIWINKLE = new THREE.Color('#b7c5f8')
const EMBER = new THREE.Color('#ff9468')
const COUNT = { none: 0, low: 7000, mid: 12000, high: 20000 }

const vertex = /* glsl */ `
  attribute vec4 aShape0;
  attribute vec4 aShape1;
  attribute vec4 aShape2;
  attribute vec4 aShape3;
  attribute vec4 aShape4;
  attribute vec4 aFromDocs;
  attribute vec4 aFromFlow;
  attribute vec4 aNormal;
  attribute float aSeed;
  uniform float uMode;
  uniform float uTime;
  uniform float uSize;
  uniform float uMouth;
  varying float vWarm;
  varying float vAlpha;

  // Fills in position, warmth and brightness for one system.
  void place(int mode, out vec3 p, out float warm, out float light) {
    vec4 s = mode == 0 ? aShape0 : mode == 1 ? aShape1 : mode == 2 ? aShape2 : mode == 3 ? aShape3 : aShape4;
    float travels = step(1.5, s.w);
    warm = s.w - 2.0 * travels;
    p = s.xyz;
    light = 0.6;

    if (travels > 0.5) {
      vec4 from = mode == 3 ? aFromDocs : mode == 4 ? aFromFlow : vec4(0.0);
      // Messages leave in bunches, so the paths read as traffic, not as lines.
      float t = fract(uTime * 0.22 + floor(aSeed * 5.0) / 5.0 + fract(aSeed * 61.0) * 0.11);
      // Out to a specialist and back again.
      if (mode == 0) t = 1.0 - abs(1.0 - 2.0 * t);
      float e = smoothstep(0.0, 1.0, t);
      p = vec3(mix(from.x, s.x, t), mix(from.yz, s.yz, mode == 0 ? t : e));
      p.y += from.w * sin(3.14159 * t);
      light = 0.6 * smoothstep(0.0, 0.08, t) * (1.0 - smoothstep(0.92, 1.0, t));
      if (mode == 0) light = 0.5 * smoothstep(0.18, 0.3, t);
    } else if (mode == 0) {
      p *= 1.0 + 0.015 * sin(uTime * 1.6 + aSeed * 30.0);
    } else if (mode == 1) {
      float x = s.x;
      float words = 0.25 + 0.75 * pow(abs(sin(x * 1.1 - uTime * 1.1)), 1.5);
      float ends = smoothstep(2.9, 2.0, abs(x)) * smoothstep(0.35, 1.1, abs(x));
      float row = exp(-s.z * s.z * 0.9);
      float wave = sin(x * 7.0 - uTime * 5.0 + s.z * 1.5) * 0.6 + sin(x * 15.0 - uTime * 8.0 - s.z * 2.0) * 0.4;
      p.y = wave * words * ends * row * 1.15;
      light = 0.25 + 0.6 * row;
    } else if (mode == 2) {
      p.y -= aNormal.w * uMouth * 0.16;
      p.z -= aNormal.w * uMouth * 0.05;
      vec3 n = normalize(normalMatrix * aNormal.xyz);
      float key = max(dot(n, normalize(vec3(-0.55, 0.5, 0.65))), 0.0);
      float rim = pow(1.0 - max(n.z, 0.0), 3.0);
      // Points on the far side are dropped, which is what makes the head solid.
      light = smoothstep(0.0, 0.25, n.z) * (s.w * (0.25 + key * 1.15) + rim * 0.3);
      warm = max(dot(n, normalize(vec3(0.9, -0.25, 0.25))), 0.0) * 0.9;
      // The chest fades out instead of ending in an edge.
      light *= smoothstep(-2.15, -1.3, p.y);
    } else if (mode == 3) {
      if (p.x < -1.0) {
        float scan = 1.3 - fract(uTime * 0.2) * 2.6;
        float hit = smoothstep(0.16, 0.0, abs(p.y - scan));
        light = 0.45 + hit * 0.55;
        warm = hit;
      } else {
        light = 0.5 + 0.3 * sin(uTime * 1.5 + aSeed * 40.0);
      }
    } else {
      light = 0.6;
    }
  }

  void main() {
    float m = clamp(uMode, 0.0, 4.0);
    int a = int(floor(min(m, 3.999)));
    float f = m - float(a);
    // Points leave one after another rather than all together.
    float t = smoothstep(0.0, 1.0, clamp((f - fract(aSeed * 17.0) * 0.45) / 0.55, 0.0, 1.0));

    vec3 pa; vec3 pb; float wa; float wb; float la; float lb;
    place(a, pa, wa, la);
    place(a + 1, pb, wb, lb);
    vec3 p = mix(pa, pb, t);
    // Mid-flight they swing out into depth.
    float flight = t * (1.0 - t) * 4.0;
    float turn = aSeed * 40.0;
    p += vec3(cos(turn), sin(turn), sin(turn * 1.7)) * flight * 0.55;

    vWarm = mix(wa, wb, t);
    vAlpha = mix(la, lb, t);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uSize * (0.75 + fract(aSeed * 91.0) * 0.6) * (10.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`
const fragment = /* glsl */ `
  uniform vec3 uCool;
  uniform vec3 uWarm;
  varying float vWarm;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.2, d) * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(mix(uCool, uWarm, clamp(vWarm, 0.0, 1.0)), a);
    #include <colorspace_fragment>
  }
`

/** How present system `i` is, from 0 to 1, at the current scroll position. */
const presence = (i: number) => {
  const t = Math.min(1, Math.max(0, 1 - Math.abs(viewState.systemsMode - i) * 2.2))
  return t * t * (3 - 2 * t)
}

function Cloud({ count, still, scale }: { count: number; still: boolean; scale: number }) {
  const dpr = useThree((s) => s.viewport.dpr)
  const height = useThree((s) => s.size.height)
  const { geometry, material } = useMemo(() => {
    const { shapes, fromDocs, fromFlow, normals, seeds } = buildShapes(count)
    const geometry = new THREE.BufferGeometry()
    // Unused by the shader, but three.js takes the draw count from it.
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3))
    shapes.forEach((s, i) => geometry.setAttribute(`aShape${i}`, new THREE.BufferAttribute(s, 4)))
    geometry.setAttribute('aFromDocs', new THREE.BufferAttribute(fromDocs, 4))
    geometry.setAttribute('aFromFlow', new THREE.BufferAttribute(fromFlow, 4))
    geometry.setAttribute('aNormal', new THREE.BufferAttribute(normals, 4))
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))
    const material = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms: {
        uMode: { value: 0 },
        uTime: { value: 2 },
        uSize: { value: 3 },
        uMouth: { value: 0 },
        uCool: { value: PERIWINKLE },
        uWarm: { value: EMBER },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    return { geometry, material }
  }, [count])
  useEffect(() => () => [geometry, material].forEach((r) => r.dispose()), [geometry, material])

  useFrame((_, delta) => {
    const u = material.uniforms
    const dt = still ? 0 : Math.min(delta, 1 / 30)
    u.uTime.value += dt
    u.uMode.value = viewState.systemsMode
    u.uSize.value = 3.1 * dpr * (height / 900) * (0.45 + 0.55 * scale)
    // The face needs points that nearly touch, more so the larger it is drawn.
    u.uSize.value *= 1 + presence(2) * 1.3 * scale * scale
    // Follows the loudness of the recording, smoothed so it does not chatter.
    const open = still ? 0 : (viewState.readMouth?.() ?? 0)
    u.uMouth.value += (open - u.uMouth.value) * 0.35
  })
  // The shader moves the points, so bounds computed on the CPU mean nothing.
  return <points geometry={geometry} material={material} frustumCulled={false} />
}

function Bead({ at, radius, color, mode }: { at: V3; radius: number; color: THREE.Color; mode: number }) {
  const mesh = useRef<THREE.Mesh>(null)
  const uniforms = useMemo(() => ({ uColor: { value: color } }), [color])
  useFrame(() => {
    if (!mesh.current) return
    const p = presence(mode)
    mesh.current.visible = p > 0.01
    mesh.current.scale.setScalar(Math.max(p, 0.001) * radius)
  })
  return (
    <mesh ref={mesh} position={at}>
      <sphereGeometry args={[1, 32, 24]} />
      <shaderMaterial vertexShader={orbVertex} fragmentShader={orbFragment} uniforms={uniforms} />
    </mesh>
  )
}

/** The master agent, moving to its place in each system. */
function Core({ still }: { still: boolean }) {
  const mesh = useRef<THREE.Mesh>(null)
  const uniforms = useMemo(() => ({ uColor: { value: EMBER } }), [])
  const places = useMemo(() => CORE.map((c) => new THREE.Vector3(...c)), [])
  useFrame(({ clock }) => {
    if (!mesh.current) return
    const i = Math.min(3, Math.floor(viewState.systemsMode))
    const f = viewState.systemsMode - i
    mesh.current.position.lerpVectors(places[i], places[i + 1], f * f * (3 - 2 * f))
    const pulse = still ? 0 : Math.sin(clock.elapsedTime * 2.2) * 0.015
    mesh.current.scale.setScalar(0.3 + pulse - presence(2) * 0.16)
  })
  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[1, 48, 32]} />
      <shaderMaterial vertexShader={orbVertex} fragmentShader={orbFragment} uniforms={uniforms} />
    </mesh>
  )
}

function Label({ text, at, mode, size }: { text: string; at: V3; mode: number; size: number }) {
  const texture = useLabel(text)
  const material = useRef<THREE.SpriteMaterial>(null)
  useFrame(() => {
    if (material.current) material.current.opacity = presence(mode)
  })
  return (
    <sprite position={at} scale={[1.6 * size, 0.32 * size, 1]} renderOrder={3}>
      <spriteMaterial ref={material} map={texture} transparent opacity={0} depthTest={false} depthWrite={false} toneMapped={false} />
    </sprite>
  )
}

function Stage({ count, still }: { count: number; still: boolean }) {
  const spin = useRef<THREE.Group>(null)
  const { width, height } = useThree((s) => s.viewport)
  const aspect = useThree((s) => s.size.width / s.size.height)
  // Wide: the copy is on the left, the scene on the right. Tall: scene on top.
  const wide = aspect > 1.05
  const scale = Math.min(1, (width * (wide ? 0.5 : 0.88)) / 6)
  const label = (wide ? 1 : 0.62) / scale
  const below = (at: V3, d: number): V3 => [at[0], at[1] - d - 0.16 * (label - 1), at[2]]

  useFrame(({ clock }) => {
    if (!spin.current || still) return
    const head = presence(2)
    const t = clock.elapsedTime
    spin.current.rotation.y = Math.sin(t * 0.35) * (0.2 + head * 0.25) + pointer.smoothX * 0.25
    spin.current.rotation.x = pointer.smoothY * -0.12 + presence(1) * 0.35
  })

  return (
    <group position={wide ? [width * 0.215, 0.1, 0] : [0, height * 0.2, 0]} scale={scale}>
      <group ref={spin}>
        <Cloud count={count} still={still} scale={scale} />
        <Core still={still} />
        <Label text="Master agent" at={below(CORE[0], 0.8)} mode={0} size={label} />
        {AGENTS.map((a) => (
          <group key={a.label}>
            <Bead at={a.at} radius={0.17} color={a.warm ? EMBER : PERIWINKLE} mode={0} />
            <Label text={a.label} at={below(a.at, 0.6)} mode={0} size={label} />
          </group>
        ))}
        <Label text="Speech in" at={[-1.8, -1.45, 0]} mode={1} size={label} />
        <Label text="Spoken reply" at={[1.8, -1.45, 0]} mode={1} size={label} />
        <Label text="Documents" at={[-2, -1.65, 0]} mode={3} size={label} />
        <Label text="Knowledge base" at={[2, -1.65, 0]} mode={3} size={label} />
        <Label text="Master agent" at={below(CORE[4], 0.68)} mode={4} size={label} />
        <Label text="Retry" at={[-0.5, -1.85, 0]} mode={4} size={label} />
        {FLOW.map((n) => (
          <group key={n.label}>
            <Bead at={n.at} radius={0.12} color={n.label === 'Check' ? EMBER : PERIWINKLE} mode={4} />
            <Label text={n.label} at={below(n.at, 0.58)} mode={4} size={label} />
          </group>
        ))}
      </group>
    </group>
  )
}

/** Default export so three.js can be split out of the first load. */
export default function SystemsScene({
  profile,
  reducedMotion,
  onReady,
}: {
  profile: DeviceProfile
  reducedMotion: boolean
  onReady: () => void
}) {
  return (
    <Canvas
      frameloop="demand"
      dpr={profile.dpr}
      flat
      gl={{ antialias: true, alpha: true, stencil: false, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 10], fov: 32, near: 1, far: 20 }}
      onCreated={onReady}
      aria-hidden="true"
    >
      <Ticker visible={() => viewState.systemsVisible} />
      <Stage count={COUNT[profile.tier]} still={reducedMotion} />
    </Canvas>
  )
}
