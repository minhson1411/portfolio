/**
 * Point positions for the five systems. Every particle has a place in all five
 * shapes, and the shader moves it from one to the next.
 *
 * Each target is a vec4. `w` packs two things: 2 is added when the particle
 * travels (from `from` to `to`, on a loop) instead of staying put, and the
 * remainder, 0 to 1, is its colour from periwinkle to ember. The head uses that
 * remainder as brightness instead, to draw the features of the face.
 */
export type V3 = [number, number, number]

export const AGENTS: { label: string; at: V3; warm: boolean }[] = [
  { label: 'RAG', at: [-1.95, 0.95, 0.5], warm: false },
  { label: 'SQL', at: [0, 1.75, -0.7], warm: true },
  { label: 'Web Search', at: [1.95, 0.95, 0.5], warm: false },
  { label: 'Summary', at: [1.3, -1.3, -0.4], warm: false },
  { label: 'In-depth Analysis', at: [-1.3, -1.3, 0.6], warm: true },
]

export const FLOW: { label: string; at: V3 }[] = [
  { label: 'Event', at: [-2.6, 0, 0] },
  { label: 'Read', at: [0.75, 1.3, 0.3] },
  { label: 'Look up', at: [0.75, 0, -0.3] },
  { label: 'Act', at: [0.75, -1.3, 0.3] },
  { label: 'Check', at: [2.55, 0, 0] },
]
/** Where the master agent sits in each system. */
export const CORE: V3[] = [
  [0, 0, 0],
  [0, 0, 0],
  [0, -1.95, 0.2],
  [0.1, 0, 0],
  [-1.1, 0, 0],
]

/** Small deterministic generator, so the shapes are the same on every visit. */
function generator(seed: number) {
  let s = seed
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const TRAVELS = 2

/* ---- Head ---- */
// Height, half width, depth to the front, depth to the back.
const PROFILE = [
  [-1.12, 0, 0, 0],
  [-1.08, 0.24, 0.5, 0.05],
  [-0.95, 0.42, 0.7, 0.12],
  [-0.72, 0.6, 0.8, 0.36],
  [-0.45, 0.72, 0.82, 0.6],
  [-0.15, 0.8, 0.83, 0.85],
  [0.15, 0.84, 0.85, 1.0],
  [0.45, 0.86, 0.9, 1.06],
  [0.75, 0.82, 0.85, 1.0],
  [1.0, 0.67, 0.67, 0.8],
  [1.18, 0.43, 0.42, 0.5],
  [1.28, 0, 0, 0],
]
function profile(y: number) {
  let i = 1
  while (i < PROFILE.length - 1 && y > PROFILE[i][0]) i++
  const a = PROFILE[i - 1]
  const b = PROFILE[i]
  const t = Math.min(1, Math.max(0, (y - a[0]) / (b[0] - a[0])))
  return [1, 2, 3].map((k) => a[k] + (b[k] - a[k]) * t)
}
const bump = (x: number, y: number, cx: number, cy: number, sx: number, sy: number) =>
  Math.exp(-(((x - cx) / sx) ** 2) - ((y - cy) / sy) ** 2)

function headSurface(angle: number, y: number): V3 {
  const [w, front, back] = profile(y)
  const x = Math.sin(angle) * w
  const c = Math.cos(angle)
  let z = c * (c > 0 ? front : back)
  if (c > 0) {
    const ax = Math.abs(x)
    // Nose: a ridge that grows from the bridge down to the tip.
    const along = Math.min(1, Math.max(0, (0.32 - y) / 0.5))
    const under = 1 / (1 + Math.exp((-0.24 - y) * 40))
    z += Math.exp(-((x / (0.07 + along * 0.06)) ** 2)) * along * under * 0.36
    z += bump(ax, y, 0.12, -0.18, 0.07, 0.06) * 0.08
    z -= bump(ax, y, 0.31, 0.2, 0.17, 0.12) * 0.17
    z += bump(ax, y, 0.31, 0.19, 0.1, 0.06) * 0.1
    z += bump(ax, y, 0.3, 0.4, 0.26, 0.07) * 0.07
    z += bump(ax, y, 0.46, -0.08, 0.17, 0.15) * 0.05
    z += bump(x, y, 0, -0.44, 0.21, 0.045) * 0.09
    z += bump(x, y, 0, -0.57, 0.18, 0.05) * 0.09
    z -= bump(x, y, 0, -0.505, 0.24, 0.018) * 0.07
    z += bump(x, y, 0, -0.9, 0.2, 0.12) * 0.07
  }
  return [x, y, z]
}
/** Brightness painted on the face. Relief alone is too subtle in points. */
function paint(angle: number, y: number) {
  if (Math.cos(angle) <= 0) return 0.3
  const x = headSurface(angle, y)[0]
  const ax = Math.abs(x)
  let v = 0.3
  v -= bump(ax, y, 0.31, 0.2, 0.2, 0.1) * 0.29
  v += bump(ax, y, 0.31, 0.19, 0.11, 0.03) * 1.1
  v += bump(ax, y - (0.3 - ax) * 0.12, 0.32, 0.385, 0.2, 0.035) * 0.65
  v += bump(x, y, 0, 0, 0.05, 0.24) * 0.5
  v += bump(x, y, 0, -0.17, 0.08, 0.05) * 0.3
  v -= bump(ax, y, 0.08, -0.26, 0.07, 0.03) * 0.5
  v -= bump(ax, y, 0.17, -0.05, 0.05, 0.2) * 0.22
  v += bump(x, y, 0, -0.44, 0.2, 0.036) * 0.65
  v += bump(x, y, 0, -0.565, 0.16, 0.04) * 0.7
  v -= bump(x, y, 0, -0.503, 0.23, 0.018) * 1
  v -= bump(x, y, 0, -0.68, 0.18, 0.04) * 0.25
  return Math.min(1, Math.max(0.02, v))
}
function bustSurface(angle: number, y: number): V3 {
  // Neck, opening out into the shoulders.
  const t = Math.min(1, Math.max(0, (-1.2 - y) / 0.6))
  const open = t * t * (3 - 2 * t)
  return [Math.sin(angle) * (0.42 + open * 1.2), y, Math.cos(angle) * (0.42 + open * 0.2) - 0.1]
}
function normalOf(f: (a: number, y: number) => V3, a: number, y: number): V3 {
  const e = 0.012
  const [a0, a1, y0, y1] = [f(a - e, y), f(a + e, y), f(a, y - e), f(a, y + e)]
  const u = [a1[0] - a0[0], a1[1] - a0[1], a1[2] - a0[2]]
  const v = [y1[0] - y0[0], y1[1] - y0[1], y1[2] - y0[2]]
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  const l = Math.hypot(n[0], n[1], n[2]) || 1
  return [n[0] / l, n[1] / l, n[2] / l]
}

export function buildShapes(count: number) {
  const random = generator(7)
  const vec4 = () => new Float32Array(count * 4)
  const shapes = [vec4(), vec4(), vec4(), vec4(), vec4()]
  const fromDocs = vec4()
  const fromFlow = vec4()
  const normals = vec4()
  const seeds = new Float32Array(count)

  const inBall = (r: number): V3 => {
    const z = random() * 2 - 1
    const a = random() * Math.PI * 2
    const s = Math.sqrt(1 - z * z)
    const k = r * (0.75 + 0.25 * random())
    return [Math.cos(a) * s * k, Math.sin(a) * s * k, z * k]
  }
  const put = (target: Float32Array, i: number, p: V3, w: number) => target.set([p[0], p[1], p[2], w], i * 4)
  const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]

  const page = (): V3 => {
    const n = Math.floor(random() * 3)
    let x = 0
    let y = 0
    if (random() < 0.3) {
      // Outline.
      const side = random() * 7
      if (side < 2) [x, y] = [random() * 1.5 - 0.75, side < 1 ? 1 : -1]
      else [x, y] = [side < 4.5 ? -0.75 : 0.75, random() * 2 - 1]
    } else {
      // Lines of text, the last one of each paragraph cut short.
      const row = Math.floor(random() * 11)
      x = -0.58 + random() * (row % 4 === 3 ? 0.6 : 1.16)
      y = 0.8 - row * 0.16 + (random() - 0.5) * 0.025
    }
    const turn = 0.5
    const z = (1 - n) * 0.55
    return [-2 + x * Math.cos(turn) + z * 0.5, y * 1.05 + (n - 1) * 0.14, z - x * Math.sin(turn)]
  }
  const clusters = Array.from({ length: 7 }, (_, i): V3 => {
    const a = (i / 6) * Math.PI * 2
    return i === 6 ? [2.05, 0, 0] : [2.05 + Math.cos(a) * 0.75, Math.sin(a) * 0.95, Math.sin(a * 2) * 0.5]
  })
  const cubeEdge = (r: number): V3 => {
    const p: V3 = [0, 0, 0]
    const axis = Math.floor(random() * 3)
    for (let k = 0; k < 3; k++) p[k] = k === axis ? (random() * 2 - 1) * r : random() < 0.5 ? -r : r
    return p
  }

  let headPoints = 0
  for (let i = 0; i < count; i++) {
    seeds[i] = random()

    // 0. Master agent, five specialists, and the messages between them.
    const pick = random()
    const agent = AGENTS[i % AGENTS.length]
    if (pick < 0.26) put(shapes[0], i, inBall(0.62), random() < 0.75 ? 1 : 0.4)
    else if (pick < 0.68) put(shapes[0], i, add(agent.at, inBall(0.4)), agent.warm ? 0.8 : 0)
    else put(shapes[0], i, add(agent.at, inBall(0.07)), TRAVELS + (agent.warm ? 0.8 : 0.1))

    // 1. Rows of sound. The shader supplies the height.
    const x = (random() * 2 - 1) * 2.9
    put(shapes[1], i, [x, 0, (Math.floor(random() * 11) - 5) * 0.26], x < 0 ? 0.95 : 0)

    // 2. A head built from level rings, like a contour map.
    const bust = random() < 0.2
    const surface = bust ? bustSurface : headSurface
    const h = bust ? Math.floor(random() * 17) : headPoints++
    const ring = h % 78
    const y = bust ? -1.02 - ring * 0.05 : -1.09 + ring * 0.0304
    // Golden-ratio steps spread points evenly along each ring, so brightness
    // comes from the features and not from random clumps.
    const slot = Math.floor(h / 78)
    const even = bust ? random() : (slot * 0.6180339887 + ring * 0.37) % 1
    // More points go to the face than to the back of the head.
    const angle = (slot % 6 < 5 ? even - 0.5 : even * 2 - 1) * Math.PI
    const k = 1.36
    const p = surface(angle, y)
    put(shapes[2], i, [p[0] * k, p[1] * k + 0.25, p[2] * k], bust ? 0.28 : paint(angle, y))
    // How far each point drops when the mouth opens: at the lips only the middle
    // moves, so the corners stay joined; toward the chin the whole jaw does.
    const drop = Math.min(1, Math.max(0, (-0.505 - y) / 0.4))
    const lips = Math.exp(-((p[0] / 0.24) ** 4))
    const jaw = bust || Math.cos(angle) < 0 || y > -0.505 ? 0 : (lips + (1 - lips) * drop * 0.6) * Math.cos(angle)
    normals.set([...normalOf(surface, angle, y), jaw], i * 4)

    // 3. Pages, read into the master agent and out to clusters of vectors.
    const role = random()
    const cluster = Math.floor(random() * clusters.length)
    const vector = add(clusters[cluster], inBall(0.3 * Math.sqrt(random()) + 0.04))
    const tone = cluster % 3 === 0 ? 0.85 : 0
    if (role < 0.5) put(shapes[3], i, page(), 0)
    else if (role < 0.8) put(shapes[3], i, vector, tone)
    else if (role < 0.9) {
      put(shapes[3], i, add(CORE[3], inBall(0.12)), TRAVELS + 0.9)
      put(fromDocs, i, page(), 0)
    } else {
      put(shapes[3], i, vector, TRAVELS + tone)
      put(fromDocs, i, add(CORE[3], inBall(0.12)), 0)
    }

    // 4. A workflow with three parallel steps, a check, and a retry loop.
    const part = random()
    if (part < 0.42) {
      put(shapes[4], i, add(FLOW[i % FLOW.length].at, cubeEdge(0.3)), i % FLOW.length === 4 ? 0.9 : 0)
    } else if (part < 0.54) {
      put(shapes[4], i, add(CORE[4], inBall(0.42)), 1)
    } else {
      const step = FLOW[1 + (i % 3)].at
      const lane = Math.floor(random() * 8)
      const [a, b, bend, warm] =
        lane === 0
          ? [FLOW[0].at, CORE[4], 0, 0]
          : lane < 4
            ? [CORE[4], step, 0, 0.1]
            : lane < 7
              ? [step, FLOW[4].at, 0, 0.1]
              : [FLOW[4].at, CORE[4], -2.3, 1]
      put(shapes[4], i, add(b, inBall(0.05)), TRAVELS + warm)
      put(fromFlow, i, add(a, inBall(0.05)), bend)
    }
  }
  return { shapes, fromDocs, fromFlow, normals, seeds }
}
