import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { pointer } from '../lib/pointer'
import { viewState } from '../lib/viewState'
import type { DeviceProfile } from '../hooks/useDeviceTier'
import { Ticker } from './Ticker'

/**
 * The hero scene: the multi-agent system from the Techvify role, with Michael
 * in the orchestrator's seat. Five specialist agents travel around the portrait
 * while a network turns behind it.
 *
 * The portrait itself is a normal <img> under this canvas, so it is crisp,
 * accessible and visible before WebGL loads. Here it exists only as an invisible
 * cut-out that writes depth, which is what hides anything passing behind it.
 * PORTRAIT must match .portrait in HeroCanvas.module.css.
 */
const PORTRAIT = { height: 0.82, aspect: 881 / 1025 }

const PERIWINKLE = new THREE.Color('#b7c5f8')
const ELECTRIC = new THREE.Color('#5470ff')
const EMBER = new THREE.Color('#ff9468')

type Orbit = { radius: number; tilt: [number, number]; speed: number }
type Agent = { label: string; orbit: number; phase: number; color: THREE.Color }

// Tilts keep the near side of every ring below the face.
const ORBITS: Orbit[] = [
  { radius: 1.95, tilt: [0.3, 0.1], speed: 0.18 },
  { radius: 2.4, tilt: [0.36, -0.2], speed: 0.18 },
]
// Same speed, a fifth of a turn apart, so no two agents ever overlap.
const AGENTS: Agent[] = [
  { label: 'RAG', orbit: 0, phase: 0.35, color: PERIWINKLE },
  { label: 'SQL', orbit: 0, phase: 2.86, color: EMBER },
  { label: 'Web Search', orbit: 1, phase: 1.61, color: PERIWINKLE },
  { label: 'Summary', orbit: 1, phase: 5.38, color: PERIWINKLE },
  { label: 'In-depth Analysis', orbit: 1, phase: 4.12, color: EMBER },
]

function PortraitCutout({ src }: { src: string }) {
  const viewport = useThree((s) => s.viewport)
  const invalidate = useThree((s) => s.invalidate)
  const texture = useMemo(() => new THREE.TextureLoader().load(src, () => invalidate()), [src, invalidate])
  useEffect(() => () => texture.dispose(), [texture])

  const h = viewport.height * PORTRAIT.height
  return (
    <mesh position={[0, (h - viewport.height) / 2, 0]} scale={[h * PORTRAIT.aspect, h, 1]} renderOrder={-1}>
      <planeGeometry />
      <meshBasicMaterial map={texture} alphaTest={0.5} colorWrite={false} />
    </mesh>
  )
}

const networkVertex = /* glsl */ `
  attribute float aSeed;
  uniform float uSize;
  varying float vSeed;
  varying float vNear;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vSeed = aSeed;
    vNear = smoothstep(-15.5, -9.5, mv.z);
    gl_PointSize = uSize * (0.6 + aSeed) * (12.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`
const pointFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uFade;
  varying float vSeed;
  varying float vNear;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float twinkle = 0.65 + 0.35 * sin(uTime * 1.4 + vSeed * 40.0);
    float a = smoothstep(0.5, 0.12, d) * twinkle * mix(0.25, 1.0, vNear) * uFade;
    gl_FragColor = vec4(uColor, a);
    #include <colorspace_fragment>
  }
`
const lineFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uFade;
  varying float vSeed;
  varying float vNear;
  void main() {
    // A signal crosses each connection now and then.
    float pulse = pow(max(0.0, sin(uTime * 0.9 + vSeed * 18.0)), 14.0);
    gl_FragColor = vec4(uColor, (0.13 + pulse * 0.5) * mix(0.2, 1.0, vNear) * uFade);
    #include <colorspace_fragment>
  }
`

/** Nodes on a sphere, each joined to its nearest neighbours. */
function Network({ count, still }: { count: number; still: boolean }) {
  const group = useRef<THREE.Group>(null)
  const dpr = useThree((s) => s.viewport.dpr)

  const { points, lines, pointMat, lineMat } = useMemo(() => {
    const nodes: THREE.Vector3[] = []
    const seeds: number[] = []
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const wobble = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1
      nodes.push(new THREE.Vector3().setFromSphericalCoords(2.75 + (wobble - 0.5) * 0.5, phi, theta))
      seeds.push(wobble)
    }

    const ends: THREE.Vector3[] = []
    const endSeeds: number[] = []
    const seen = new Set<string>()
    nodes.forEach((node, i) => {
      nodes
        .map((other, j) => ({ j, d: node.distanceToSquared(other) }))
        .sort((a, b) => a.d - b.d)
        .slice(1, 4)
        .forEach(({ j }) => {
          const id = i < j ? `${i}-${j}` : `${j}-${i}`
          if (seen.has(id)) return
          seen.add(id)
          ends.push(node, nodes[j])
          endSeeds.push(seeds[i], seeds[i] + 0.06)
        })
    })

    const build = (v: THREE.Vector3[], s: number[]) =>
      new THREE.BufferGeometry()
        .setFromPoints(v)
        .setAttribute('aSeed', new THREE.Float32BufferAttribute(s, 1))
    const material = (fragmentShader: string, color: THREE.Color) =>
      new THREE.ShaderMaterial({
        vertexShader: networkVertex,
        fragmentShader,
        uniforms: {
          uColor: { value: color },
          uTime: { value: 0 },
          uFade: { value: 1 },
          uSize: { value: 5 },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    return {
      points: build(nodes, seeds),
      lines: build(ends, endSeeds),
      pointMat: material(pointFragment, PERIWINKLE),
      lineMat: material(lineFragment, ELECTRIC),
    }
  }, [count])

  useEffect(
    () => () => [points, lines, pointMat, lineMat].forEach((r) => r.dispose()),
    [points, lines, pointMat, lineMat],
  )

  useFrame((_, delta) => {
    if (!group.current) return
    const dt = still ? 0 : Math.min(delta, 1 / 30)
    group.current.rotation.y += dt * 0.09
    group.current.rotation.x = 0.2 + (still ? 0 : pointer.smoothY * -0.12 + viewState.heroProgress * 0.6)
    const fade = 1 - viewState.heroProgress * 0.7
    for (const m of [pointMat, lineMat]) {
      m.uniforms.uTime.value += dt
      m.uniforms.uFade.value = fade
    }
    pointMat.uniforms.uSize.value = 5 * dpr
  })

  return (
    <group ref={group} position={[0, 0.35, -2.9]}>
      <lineSegments geometry={lines} material={lineMat} />
      <points geometry={points} material={pointMat} />
    </group>
  )
}

const ringVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const ringFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uHeads[3];
  uniform float uDir;
  varying vec2 vUv;
  void main() {
    float a = 0.22;
    for (int i = 0; i < 3; i++) {
      if (uHeads[i] < 0.0) continue;
      float behind = fract((uHeads[i] - vUv.x) * uDir);
      a += pow(max(0.0, 1.0 - behind * 5.0), 2.0) * 0.8;
    }
    gl_FragColor = vec4(uColor, min(a, 1.0));
    #include <colorspace_fragment>
  }
`
const orbVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`
const orbFragment = /* glsl */ `
  uniform vec3 uColor;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    // Glass bead: dark body, bright rim, one soft window reflection.
    vec3 n = normalize(vNormal);
    float rim = pow(1.0 - max(dot(n, vView), 0.0), 1.8);
    float spec = pow(max(dot(n, normalize(vec3(-0.45, 0.7, 0.6))), 0.0), 26.0);
    float bounce = pow(max(dot(n, normalize(vec3(0.5, -0.7, 0.4))), 0.0), 3.0);
    vec3 c = uColor * (0.28 + rim * 0.95 + bounce * 0.45) + vec3(spec);
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }
`

function useLabel(text: string) {
  const invalidate = useThree((s) => s.invalidate)
  const label = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 640
    canvas.height = 128
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 4
    return { canvas, texture }
  }, [])

  useEffect(() => {
    const font = '600 50px "Hanken Grotesk Variable", system-ui, sans-serif'
    const draw = () => {
      const { canvas, texture } = label
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.font = font
      const w = ctx.measureText(text).width + 72
      ctx.beginPath()
      ctx.roundRect((canvas.width - w) / 2, 18, w, 92, 46)
      ctx.fillStyle = 'rgba(27, 42, 75, 0.88)'
      ctx.fill()
      ctx.lineWidth = 3
      ctx.strokeStyle = 'rgba(214, 223, 255, 0.5)'
      ctx.stroke()
      ctx.fillStyle = '#f8f3ec'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(text, canvas.width / 2, 66)
      texture.needsUpdate = true
      invalidate()
    }
    draw()
    document.fonts?.load(font).then(draw, () => {})
  }, [label, text, invalidate])

  useEffect(() => () => label.texture.dispose(), [label])
  return label.texture
}

function AgentNode({
  agent,
  angles,
  index,
  labelScale,
}: {
  agent: Agent
  angles: number[]
  index: number
  labelScale: number
}) {
  const node = useRef<THREE.Group>(null)
  const texture = useLabel(agent.label)
  const { radius } = ORBITS[agent.orbit]
  const uniforms = useMemo(() => ({ uColor: { value: agent.color } }), [agent.color])

  useFrame(() => {
    const a = angles[index]
    node.current?.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0)
  })

  return (
    <group ref={node}>
      <mesh>
        <sphereGeometry args={[0.115, 32, 24]} />
        <shaderMaterial vertexShader={orbVertex} fragmentShader={orbFragment} uniforms={uniforms} />
      </mesh>
      {/* Hung below the bead; sprites always face the reader. */}
      <sprite scale={[1.6 * labelScale, 0.32 * labelScale, 1]} center={new THREE.Vector2(0.5, 1.45)} renderOrder={3}>
        <spriteMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
      </sprite>
    </group>
  )
}

function Orbits({ still }: { still: boolean }) {
  const group = useRef<THREE.Group>(null)
  const width = useThree((s) => s.viewport.width)
  // Narrow frames shrink the orbits; labels keep their size so they stay legible.
  const scale = Math.min(1, width / 6)
  const angles = useMemo(() => AGENTS.map((a) => a.phase), [])

  const rings = useMemo(
    () =>
      ORBITS.map((orbit) => ({
        uColor: { value: PERIWINKLE },
        uDir: { value: Math.sign(orbit.speed) },
        uHeads: { value: [-1, -1, -1] },
      })),
    [],
  )

  // Priority -1: positions are settled before the nodes read them. Negative
  // priorities do not take over rendering from R3F.
  useFrame((_, delta) => {
    const dt = still ? 0 : Math.min(delta, 1 / 30)
    const used = ORBITS.map(() => 0)
    AGENTS.forEach((agent, i) => {
      angles[i] += ORBITS[agent.orbit].speed * dt
      const turn = angles[i] / (Math.PI * 2)
      rings[agent.orbit].uHeads.value[used[agent.orbit]++] = turn - Math.floor(turn)
    })
    if (group.current && !still) {
      group.current.rotation.x = pointer.smoothY * -0.06
      group.current.rotation.y = pointer.smoothX * 0.14
      group.current.position.y = -0.95 - viewState.heroProgress * 0.4
    }
  }, -1)

  return (
    <group ref={group} position={[0, -0.95, 0]} scale={scale}>
      {ORBITS.map((orbit, o) => (
        // Laid flat, then tipped toward the camera by the tilt.
        <group key={o} rotation={[-Math.PI / 2 + orbit.tilt[0], orbit.tilt[1], 0]}>
          <mesh>
            <torusGeometry args={[orbit.radius, 0.011, 8, 180]} />
            <shaderMaterial
              vertexShader={ringVertex}
              fragmentShader={ringFragment}
              uniforms={rings[o]}
              transparent
              depthWrite={false}
            />
          </mesh>
          {AGENTS.map(
            (agent, i) =>
              agent.orbit === o && <AgentNode key={agent.label} agent={agent} angles={angles} index={i} labelScale={1 / scale} />,
          )}
        </group>
      ))}
    </group>
  )
}

/** Default export so three.js can be split out of the first load. */
export default function AgentScene({
  profile,
  reducedMotion,
  portrait,
  onReady,
}: {
  profile: DeviceProfile
  reducedMotion: boolean
  portrait: string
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
      <Ticker />
      <PortraitCutout src={portrait} />
      <Network count={profile.nodes} still={reducedMotion} />
      <Orbits still={reducedMotion} />
    </Canvas>
  )
}
