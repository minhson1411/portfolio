#include noise.glsl

uniform float uTime;
uniform float uAmp;      // overall displacement amplitude
uniform float uFreq;     // base noise frequency
uniform float uWarp;     // domain-warp strength
uniform float uBulge;    // pointer-driven bulge amount
uniform float uScroll;   // 0..1 scroll progress through the hero
uniform vec3  uPointer;  // pointer direction in view space

varying vec3  vNormal;
varying vec3  vViewDir;
varying vec3  vPos;
varying float vDisp;

/* Three octaves is enough for a liquid read; more just costs fill rate. */
float fbm(vec3 p) {
  float f = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    f += a * snoise(p);
    p *= 2.02;
    a *= 0.5;
  }
  return f;
}

/* Domain warping is what separates "organic matter" from "wobbling ball":
   the noise field is sampled through another noise field, so ridges fold and
   drift instead of merely pulsing. */
vec3 warp(vec3 p) {
  vec3 q = vec3(
    fbm(p + vec3(0.0, 1.7, 9.2)),
    fbm(p + vec3(5.2, 1.3, 2.8)),
    fbm(p + vec3(3.1, 7.4, 1.1))
  );
  return p + uWarp * q;
}

float surface(vec3 p) {
  vec3 sp = p * uFreq + vec3(0.0, uTime * 0.16, uTime * 0.09);
  float n = fbm(warp(sp));

  // A soft directional swell that follows the pointer, so the mass feels like
  // it is being drawn toward the cursor rather than reacting instantly.
  float toward = max(dot(normalize(p), uPointer), 0.0);
  float bulge = pow(toward, 3.0) * uBulge;

  // Scrolling tightens the surface: the object settles as the reader moves on.
  float settle = mix(1.0, 0.55, uScroll);

  return (n * uAmp + bulge) * settle;
}

void main() {
  vec3 pos = normalize(position);

  float d = surface(pos);
  vec3 displaced = pos * (1.0 + d);

  /* Re-derive the normal from two neighbours on the tangent plane. Cheaper and
     far more stable than a CPU-side computeVertexNormals every frame. */
  vec3 tangent = normalize(cross(pos, vec3(0.0, 1.0, 0.0) + 1e-4));
  vec3 bitangent = normalize(cross(pos, tangent));
  float eps = 0.055;

  vec3 na = normalize(pos + tangent * eps);
  vec3 nb = normalize(pos + bitangent * eps);
  vec3 pa = na * (1.0 + surface(na));
  vec3 pb = nb * (1.0 + surface(nb));

  vec3 n = normalize(cross(pa - displaced, pb - displaced));
  // Keep the normal pointing outward regardless of cross-product handedness.
  n *= sign(dot(n, pos));

  vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);

  vNormal = normalize(normalMatrix * n);
  vViewDir = normalize(-mvPosition.xyz);
  vPos = displaced;
  vDisp = d;

  gl_Position = projectionMatrix * mvPosition;
}
