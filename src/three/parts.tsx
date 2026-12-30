import { useEffect, useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'

/* Pieces shared by the hero scene and the agent-systems scene. */

export const orbVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`
export const orbFragment = /* glsl */ `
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

/** A pill-shaped text label drawn to a texture, for use on a sprite. */
export function useLabel(text: string) {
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
