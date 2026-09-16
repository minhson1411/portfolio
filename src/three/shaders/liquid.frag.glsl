uniform vec3  uInk;        // core colour of the mass
uniform vec3  uRim;        // Fresnel rim colour
uniform vec3  uSheen;      // grazing-angle sheen
uniform vec3  uGround;     // page background, for the refraction tint
uniform float uTime;
uniform float uScroll;

varying vec3  vNormal;
varying vec3  vViewDir;
varying vec3  vPos;
varying float vDisp;

/* Ordered dither. Large dark gradients on an 8-bit buffer band badly; a sub-LSB
   dither costs one texture-free instruction and removes it entirely. */
float dither(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) / 255.0;
}

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(vViewDir);

  float facing = clamp(dot(N, V), 0.0, 1.0);

  // Fresnel: the object reads as a dense, slightly wet solid against a light
  // page — bright only where the surface turns away from the viewer.
  float fresnel = pow(1.0 - facing, 4.2);
  float grazing = pow(1.0 - facing, 11.0);

  // Two fixed key lights. No scene lighting, no shadow maps — a single pass.
  vec3 keyDir = normalize(vec3(0.55, 0.8, 0.6));
  vec3 fillDir = normalize(vec3(-0.7, -0.2, 0.35));
  float key = max(dot(N, keyDir), 0.0);
  float fill = max(dot(N, fillDir), 0.0);

  // Specular from the key light, tight enough to read as a liquid highlight.
  vec3 H = normalize(keyDir + V);
  float spec = pow(max(dot(N, H), 0.0), 64.0);

  // Ridge accent: crests of the displacement catch slightly more light, which
  // is what makes the motion legible as flow rather than as a wobble.
  float ridge = smoothstep(0.04, 0.22, vDisp);

  vec3 color = uInk;
  color += uInk * key * 0.26;
  color += uSheen * fill * 0.07;
  color = mix(color, uRim, fresnel * 0.5);
  color += uSheen * grazing * 0.22;
  color += vec3(spec) * 0.22;
  color = mix(color, uRim, ridge * 0.09);

  // A thin wash of the page colour at the silhouette, so the mass sits in the
  // page rather than on top of it. Stands in for refraction at a fraction of
  // the cost of a render target.
  color = mix(color, uGround, grazing * 0.12);

  // The object recedes slightly as the reader scrolls past the hero.
  float presence = mix(1.0, 0.82, uScroll);
  color = mix(uGround, color, presence);

  color += dither(gl_FragCoord.xy + uTime);

  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
