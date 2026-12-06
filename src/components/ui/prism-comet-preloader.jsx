import * as React from 'react'

// Electric Blue, Ice Silver & Warm Gold palette aligned with the portfolio theme
const DEFAULT_PALETTE = {
  background: '#000000',
  blue: '#2563eb',
  violet: '#38bdf8',
  magenta: '#fbbf24',
  cyan: '#bae6fd',
  gold: '#fde68a',
}

const SPARK = 'M0-1C.07-.24.24-.07 1 0 .24.07.07.24 0 1-.07.24-.24.07-1 0-.24-.07-.07-.24 0-1Z'

// ~3.7s total first-visit sequence: 1800ms morph + 950ms ignite + 220ms hold + 720ms lift
const IGNITE_MS = 950
const HOLD_MS = 220
const LIFT_MS = 720

const TAU = Math.PI * 2
const HERO_Y = 0.08
const HERO_R = 0.28
const HERO_ROT = 0.38
const HEAD_R = 0.05

const clamp01 = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x)
const lerp = (a, b, t) => a + (b - a) * t
const sm = (t) => t * t * (3 - 2 * t)

const KNOTS = [
  [0, 0],
  [0.2, 0.28],
  [0.45, 0.56],
  [0.75, 0.84],
  [1, 1],
]

function pcpSimulated(t) {
  if (t <= 0) return 0
  if (t >= 1) return 1
  for (let i = 0; i < KNOTS.length - 1; i++) {
    const [t0, p0] = KNOTS[i]
    const [t1, p1] = KNOTS[i + 1]
    if (t <= t1) return p0 + (p1 - p0) * sm((t - t0) / (t1 - t0))
  }
  return 1
}

function pcpEase(t) {
  const x = clamp01(t)
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}

function pcpMorph(p) {
  const x = clamp01(p) * 4
  const k = Math.min(3, Math.floor(x))
  return k + sm(clamp01((x - k - 0.25) / 0.75))
}

function pcpView(aspect) {
  const zoom = Math.max(1, 0.92 / Math.max(aspect, 0.1))
  return { zoom, w: aspect * zoom, h: zoom }
}

function pcpHead(aspect) {
  const v = pcpView(aspect)
  const x = -Math.min(v.w * 0.3, 0.52)
  const y = -v.h * 0.2
  const tail = lerp(1.05, 0.5, clamp01((aspect - 0.5) / 1))
  const room = Math.min((v.w / 2 - x) / Math.cos(tail), (v.h / 2 - y) / Math.sin(tail))
  return { x, y, tail, room }
}

function pcpRig(m, aspect) {
  const { zoom, w, h } = pcpView(aspect)
  const s1 = sm(clamp01(m))
  const s2 = sm(clamp01(m - 1))
  const s3 = sm(clamp01(m - 2))
  const s4 = sm(clamp01(m - 3))

  let phi = Math.max(0.02, s1 * TAU)
  const rho0 = ((1 - s1) * w) / phi
  let ax = 0
  let ay = (h / 2) * (1 - s1) + rho0
  let beta = -Math.PI / 2
  let kv = lerp(1 / h, 2.6, s1)

  beta += s2 * Math.PI
  phi = lerp(phi, 0.85, s2)
  ay = lerp(ay, -0.3, s2)
  kv = lerp(kv, 1.45, s2)

  const head = pcpHead(aspect)
  beta = lerp(beta, head.tail, s3)
  phi = lerp(phi, 0.55, s3)
  ax = lerp(ax, head.x, s3)
  ay = lerp(ay, head.y, s3)
  kv = lerp(kv, Math.max(0.75, 0.8 / (head.room * 0.92)), s3)

  const closed = sm(clamp01((phi / TAU - 0.9) / 0.1))
  return {
    zoom,
    ax,
    ay,
    beta,
    phi,
    rho0,
    kv,
    vf: lerp(1, 0.32, s3),
    narrow: lerp(lerp(1, 0.55, s2), 0.3, s3),
    wave: s3,
    bulge: s2 * (1 - s3),
    edge: clamp01(s1 * 4) * (1 - closed),
    closed,
    star: s4,
    lines: s4,
  }
}

function pcpIgnite(i, aspect) {
  const head = pcpHead(aspect)
  const x = clamp01(i)
  const e = pcpEase(x)
  const cx = head.x * 0.15 + 0.22
  const cy = head.y - 0.1
  const k = 1 - e
  return {
    x: k * k * head.x + 2 * k * e * cx,
    y: k * k * head.y + 2 * k * e * cy + e * e * HERO_Y,
    r: lerp(HEAD_R, HERO_R, sm(clamp01((x - 0.08) / 0.8))),
    rot: lerp(0, HERO_ROT + TAU, e),
    mode: sm(clamp01((x - 0.3) / 0.55)),
    comet: 1 - sm(clamp01((x - 0.05) / 0.5)),
    retract: sm(clamp01(x / 0.5)),
    lines: 1 - sm(clamp01((x - 0.4) / 0.4)),
    bloom: Math.exp(-Math.pow((x - 0.32) / 0.08, 2)),
  }
}

function pcpHex(s) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(s).trim())
  if (!m) return null
  const h = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1]
  return [0, 2, 4].map((o) => parseInt(h.slice(o, o + 2), 16) / 255)
}

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

const FRAG = `
precision mediump float;

uniform vec2 uRes;
uniform float uZoom;
uniform float uTime;

uniform vec2 uApex;
uniform float uBeta;
uniform float uPhi;
uniform float uRho0;
uniform float uKv;
uniform float uVf;
uniform float uNarrow;
uniform float uWave;
uniform float uBulge;
uniform float uEdge;
uniform float uClosed;
uniform float uComet;
uniform float uLines;
uniform float uLineDir;

uniform vec2 uStarC;
uniform float uStarR;
uniform float uStarAmt;
uniform float uStarMode;
uniform float uStarRot;
uniform float uSwirl;
uniform vec2 uTilt;
uniform float uHoleOpen;
uniform float uFlash;
uniform float uBloom;

uniform vec3 uPtr;
uniform vec3 uBg;
uniform vec3 uBlue;
uniform vec3 uViolet;
uniform vec3 uMagenta;
uniform vec3 uCyan;
uniform vec3 uGold;
uniform float uExposure;

#define PI 3.14159265
#define TAU 6.28318531

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float pnoise(vec2 p, float per) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 w = f * f * (3.0 - 2.0 * f);
  float x0 = mod(i.x, per);
  float x1 = mod(i.x + 1.0, per);
  float a = hash(vec2(x0, i.y));
  float b = hash(vec2(x1, i.y));
  float c = hash(vec2(x0, i.y + 1.0));
  float d = hash(vec2(x1, i.y + 1.0));
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}

float fbm(vec2 p, float per) {
  float s = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 3; i++) {
    s += amp * pnoise(p, per);
    p = p * 2.0 + vec2(0.0, 17.3);
    per *= 2.0;
    amp *= 0.5;
  }
  return s / 0.875;
}

mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, s, -s, c);
}

vec3 sheet(float u, float v, float t) {
  float X = u * 20.0;
  float vy = v * uVf;
  float w = fbm(vec2(X * 0.5, vy * 1.3 - t * 0.12), 10.0);
  float wave = sin(v * 9.0 - t * 2.2) * uWave * 0.9;
  float n = fbm(vec2(X + (w - 0.5) * 5.0 + wave, vy * 1.6 - t * 0.22), 20.0);
  float ridge = 1.0 - abs(n * 2.0 - 1.0);
  float ribbons = pow(ridge, mix(5.0, 2.6, uWave));
  float blob = pnoise(vec2(X * 0.25, v * 2.2 - t * 0.18), 5.0);
  float len = 0.5 + 0.42 * pnoise(vec2(X * 0.5, 3.7 + t * 0.03), 10.0);
  float body = smoothstep(len + 0.08, len - 0.42, v) * smoothstep(-0.02, 0.07, v);
  float I = ribbons * body * (0.3 + 1.25 * blob);

  float hue = pnoise(vec2(X * 0.5, v * 0.7 + t * 0.04 + 9.0), 10.0);
  vec3 c = mix(uBlue, uViolet, smoothstep(0.22, 0.58, hue));
  c = mix(c, uMagenta, smoothstep(0.6, 0.92, hue) * 0.85);
  vec3 col = c * I * 1.65;
  float fringe = smoothstep(0.42, 0.62, I) * smoothstep(1.0, 0.68, I);
  col += mix(uGold, uCyan, smoothstep(0.3, 0.7, hue)) * fringe * 0.55;
  col += vec3(0.98, 0.99, 1.0) * smoothstep(0.72, 1.25, I) * 1.3;

  float across = mix(1.0 - 0.7 * smoothstep(0.0, 0.5, abs(u - 0.5)), 1.0, uClosed);
  float flare = exp(-abs(v) * 6.5) * 0.55 + exp(-abs(v) * 30.0) * 1.25;
  col += mix(uCyan, vec3(1.0), 0.45) * flare * across;

  vec2 g = vec2(u * 56.0, v * 18.0 - t * 0.7);
  vec2 id = floor(g);
  id.x = mod(id.x, 56.0);
  float h = hash(id + 11.0);
  vec2 off = vec2(hash(id + 3.7), hash(id + 9.1)) - 0.5;
  float spark = step(0.935, h) * smoothstep(0.17, 0.0, length(fract(g) - 0.5 - off * 0.6));
  spark *= (0.55 + 0.45 * sin(t * 6.0 + h * 40.0)) * smoothstep(0.05, 0.2, v) * smoothstep(1.15, 0.6, v);
  col += mix(uGold, vec3(1.0), 0.35) * spark * 1.45;
  return col;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 a = p * uZoom;
  float t = uTime;

  vec2 pd = a - uPtr.xy;
  float pr = dot(pd, pd);
  vec2 aw = uPtr.xy + rot(uPtr.z * 1.5 * exp(-pr * 14.0)) * pd * (1.0 - uPtr.z * 0.22 * exp(-pr * 24.0));

  vec3 col = uBg + uBlue * 0.04 * smoothstep(1.2, 0.0, length(p));
  float alpha = 1.0;

  if (uComet > 0.001) {
    vec2 d = aw - uApex;
    float rho = length(d);
    float ang = mod(atan(d.y, d.x) - uBeta + PI, TAU) - PI;
    float v = (rho - uRho0) * uKv;
    float u = ang / uPhi * (1.0 - uBulge * 0.45 * sin(clamp(v, 0.0, 1.0) * PI)) + 0.5;
    float mask = mix(1.0, smoothstep(0.0, 0.07, u) * smoothstep(1.0, 0.93, u), uEdge);
    col += sheet(0.5 + (u - 0.5) * uNarrow, v, t) * mask * uComet;
    col += mix(uViolet, uCyan, 0.5) * exp(-pr * 70.0) * uPtr.z * 0.1;
  }

  if (uLines > 0.001) {
    vec2 dir = vec2(cos(uLineDir), sin(uLineDir));
    float along = dot(a, dir);
    float across = dot(a, vec2(-dir.y, dir.x)) * 36.0;
    float h = hash(vec2(floor(across), 3.1));
    float lane = fract(across) - 0.5;
    float seg = fract(along * 0.45 - t * (0.5 + h * 1.3) + h * 9.0);
    float line = step(0.82, h) * exp(-lane * lane * 40.0) * smoothstep(0.0, 0.08, seg) * smoothstep(0.42, 0.1, seg);
    col += mix(uBlue, uViolet, hash(vec2(h, 1.0))) * line * uLines * 0.82;
  }

  if (uStarAmt > 0.001) {
    vec2 q = a - uStarC;
    float den = max(0.2, 1.0 + dot(q, uTilt));
    q /= den;
    float rr = length(q);
    float R = max(uStarR, 0.0001);
    q = rot(uStarRot + uSwirl * min(rr / R, 3.0)) * q;
    float e = mix(0.46, 0.6, uStarMode);
    vec2 qa = abs(q) / R + 0.00001;
    float S = pow(pow(qa.x, e) + pow(qa.y, e), 1.0 / e);
    float ang = atan(q.y, q.x);

    vec3 spark = vec3(1.0) * smoothstep(1.0, 0.5, S) * 2.3;
    spark += mix(uMagenta, uViolet, 0.45) * (0.65 / (1.0 + S * S * 0.5));
    spark += uMagenta * exp(-rr / R * 0.8) * 0.45;
    col += spark * uStarAmt * (1.0 - uStarMode);

    if (uStarMode > 0.001) {
      float aa = 2.5 * uZoom * den / (uRes.y * R);
      float inside = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, S);
      float sf = S + 0.05 * sin(ang * 2.0 + t * 0.6) + 0.03 * sin(rr / R * 9.0 - t);
      vec3 ic = vec3(2.4, 2.45, 2.6);
      ic = mix(ic, mix(vec3(1.5), uMagenta * 1.85, 0.65), smoothstep(0.42, 0.66, sf));
      ic = mix(ic, uViolet * 1.65, smoothstep(0.66, 0.82, sf));
      ic = mix(ic, uCyan * 1.7, smoothstep(0.82, 0.94, sf));
      ic += vec3(0.9, 0.95, 1.0) * smoothstep(0.93, 1.0, S) * 1.3;

      float o = max(S - 1.0, 0.0);
      float fold = 0.5 + 0.5 * sin(ang * 2.0 + 0.7);
      vec3 mem = mix(uBg, uBlue, 0.1) * 1.3;
      mem += uBlue * (0.1 + 0.16 * fold) * exp(-o * 0.55);
      mem += uBlue * 0.45 * exp(-o * 4.5) + uCyan * 0.75 * exp(-o * 26.0);
      mem -= vec3(0.05) * exp(-o * 9.0) * (1.0 - exp(-o * 60.0));
      float rays = pow(0.5 + 0.5 * sin(ang * 6.0 + sin(ang * 3.0 + t * 0.2) * 1.6 + t * 0.05), 7.0);
      mem += mix(uCyan, vec3(1.0), 0.4) * rays * exp(-rr / R * 0.7) * 0.65;
      mem += mix(uCyan, vec3(1.0), 0.6) * exp(-o * 7.0) * 0.32;

      vec3 portal = mix(max(mem, vec3(0.0)), ic, inside);
      col = mix(col, portal, uStarMode);
      float hole = inside * (1.0 - smoothstep(0.5, 0.88, S));
      alpha = 1.0 - uHoleOpen * hole * uStarMode;
    }
  }

  float bd = length(a - uStarC);
  col += vec3(0.98, 0.99, 1.0) * uBloom * (exp(-bd * 18.0) * 2.8 + exp(-bd * 5.5) * 1.0 + 0.03);

  col = 1.0 - exp(-col * uExposure);
  col *= 1.0 - 0.48 * smoothstep(0.35, 1.25, length(p * vec2(0.9, 1.0)));
  col = mix(col, vec3(1.0), uFlash);
  alpha = mix(alpha, 1.0, uFlash);
  gl_FragColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);
}
`

const UNIFORMS = [
  'uRes', 'uZoom', 'uTime', 'uApex', 'uBeta', 'uPhi', 'uRho0', 'uKv', 'uVf', 'uNarrow', 'uWave', 'uBulge', 'uEdge',
  'uClosed', 'uComet', 'uLines', 'uLineDir', 'uStarC', 'uStarR', 'uStarAmt', 'uStarMode', 'uStarRot',
  'uSwirl', 'uTilt', 'uHoleOpen', 'uFlash', 'uBloom', 'uPtr', 'uBg', 'uBlue', 'uViolet', 'uMagenta', 'uCyan', 'uGold',
  'uExposure',
]

function link(gl, vert, frag) {
  const program = gl.createProgram()
  if (!program) return null
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vert],
    [gl.FRAGMENT_SHADER, frag],
  ]) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader)
      return null
    }
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  return program
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof matchMedia === 'undefined') return
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return reduced
}

const PCP_CSS = `
.pcp-root {
  position: relative;
  width: 100%;
  overflow: hidden;
  isolation: isolate;
  -webkit-tap-highlight-color: transparent;
}
.pcp-root:not([data-phase="done"]) { background: var(--pcp-bg); }
.pcp-root svg, .pcp-root canvas { max-width: none; }
.pcp-gate {
  position: absolute;
  inset: 0;
  z-index: 10;
  background: var(--pcp-bg);
  cursor: pointer;
  outline: none;
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
}
.pcp-root[data-phase="lift"] .pcp-gate { pointer-events: none; }
.pcp-root[data-phase="lift"][data-hole="true"] .pcp-gate {
  background: transparent;
  opacity: 0;
  transition: opacity 0.35s ease 0.45s;
}
.pcp-root[data-phase="lift"][data-hole="true"][data-gl="false"] .pcp-gate { transition-delay: 0.2s; }
.pcp-layer, .pcp-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
}

/* No-WebGL GPU-free Electric Blue & Warm Gold fallback */
.pcp-fallback {
  background:
    radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--pcp-magenta) 45%, transparent) 0%, transparent 30%),
    radial-gradient(ellipse 62% 46% at 38% 48%, color-mix(in srgb, var(--pcp-blue) 45%, transparent) 0%, transparent 70%),
    radial-gradient(ellipse 62% 46% at 62% 52%, color-mix(in srgb, var(--pcp-gold) 35%, transparent) 0%, transparent 72%),
    var(--pcp-bg);
}
.pcp-fbstar {
  position: absolute;
  left: 50%;
  top: 50%;
  width: calc(var(--pcp-u) * 0.56);
  height: calc(var(--pcp-u) * 0.56);
  margin: calc(var(--pcp-u) * -0.28) 0 0 calc(var(--pcp-u) * -0.28);
  fill: #ffffff;
  opacity: 0.9;
  transform: scale(0.18);
  transition: transform 0.95s cubic-bezier(0.5, 0, 0.1, 1);
}
.pcp-root:not([data-phase="load"]) .pcp-fbstar { transform: rotate(45deg) scale(1); }

/* Thin subtle letterbox during portal ignition */
.pcp-bar {
  position: absolute;
  left: 0;
  right: 0;
  height: calc(var(--pcp-u) * 0.05);
  background: #000;
  pointer-events: none;
  transition: transform 0.75s cubic-bezier(0.7, 0, 0.2, 1);
}
.pcp-bar-top { top: 0; transform: translateY(-101%); }
.pcp-bar-bot { bottom: 0; transform: translateY(101%); }
.pcp-root[data-phase="ignite"] .pcp-bar, .pcp-root[data-phase="reveal"] .pcp-bar { transform: none; }

@media (prefers-reduced-motion: reduce) {
  .pcp-bar, .pcp-fbstar { transition-duration: 0.01s; }
  .pcp-root[data-phase="lift"][data-hole="true"] .pcp-gate { transition-delay: 0s; }
}
`

export default function PrismCometPreloader({
  loop = false,
  assetsReady = true,
  durationMs = 1800,
  palette,
  intensity = 1,
  speed = 1.1,
  quality,
  height = '100svh',
  onRevealStart,
  onComplete,
  className = '',
}) {
  const [phase, setPhase] = React.useState('load')
  const [cycle, setCycle] = React.useState(0)
  const [failed, setFailed] = React.useState(false)
  const [generation, setGeneration] = React.useState(0)
  const [box, setBox] = React.useState({ w: 1280, h: 800 })
  const still = usePrefersReducedMotion()

  const rootRef = React.useRef(null)
  const rectRef = React.useRef({ left: 0, top: 0, width: 1280, height: 800 })
  const canvasRef = React.useRef(null)
  const pointerRef = React.useRef(null)
  const rushRef = React.useRef(false)
  const shownRef = React.useRef(0)
  const phaseRef = React.useRef('load')
  const phaseAtRef = React.useRef(0)
  const cycleRef = React.useRef(cycle)
  const assetsReadyRef = React.useRef(assetsReady)
  const onRevealStartRef = React.useRef(onRevealStart)
  const onCompleteRef = React.useRef(onComplete)

  const hole = !loop
  const colors = { ...DEFAULT_PALETTE, ...palette }
  const isNarrow = box.w < 720
  const resolvedQuality = quality ?? (isNarrow ? 0.45 : 0.56)

  const look = {
    colors,
    exposure: 1.2 * Math.min(2, Math.max(0.4, intensity)),
    speed: Math.min(3, Math.max(0, speed)),
    quality: Math.min(1, Math.max(0.35, resolvedQuality)),
    hole,
  }
  const lookRef = React.useRef(look)

  React.useEffect(() => {
    cycleRef.current = cycle
    assetsReadyRef.current = assetsReady
    onRevealStartRef.current = onRevealStart
    onCompleteRef.current = onComplete
    lookRef.current = look
  })

  const igniteMs = still ? 120 : IGNITE_MS
  const liftMs = still ? 120 : LIFT_MS
  const holdMs = still ? 40 : HOLD_MS

  React.useEffect(() => {
    phaseRef.current = phase
    phaseAtRef.current = performance.now()
    if (phase === 'lift') {
      onRevealStartRef.current?.()
    }
  }, [phase, cycle])

  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const measure = () => {
      const r = root.getBoundingClientRect()
      if (r.width > 0 && r.height > 0) {
        rectRef.current = { left: r.left, top: r.top, width: r.width, height: r.height }
        setBox({ w: Math.round(r.width), h: Math.round(r.height) })
      }
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    return () => ro.disconnect()
  }, [])

  // Simulated ~1.8s load glide waiting safely for critical hero assets (hard cap 3.5s so it never stalls)
  React.useEffect(() => {
    if (phase !== 'load') return
    let raf = 0
    let shown = 0
    let last = performance.now()
    const start = last
    rushRef.current = false

    const tick = (now) => {
      const dt = Math.min(64, now - last)
      last = now
      const elapsed = now - start
      let target = pcpSimulated(elapsed / Math.max(400, durationMs))
      // Hold at 0.96 max until critical assets report ready, or release unconditionally after 3500ms
      if (target >= 0.96 && !assetsReadyRef.current && elapsed < 3500 && !rushRef.current) {
        target = 0.96
      }
      if (rushRef.current || still) target = 1
      const rate = rushRef.current || still ? 0.14 : 1
      shown += (target - shown) * Math.min(1, rate * (dt / 16.7))
      if (target - shown < 0.002) shown = target
      shownRef.current = shown

      if (shown >= 1 && (assetsReadyRef.current || elapsed >= 3500 || rushRef.current || still)) {
        setPhase('ignite')
        return
      }
      raf = requestAnimationFrame(tick)
    }

    shownRef.current = 0
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [phase, cycle, durationMs, still])

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let gl = null
    try {
      gl = canvas.getContext('webgl', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'high-performance',
      })
    } catch {
      gl = null
    }
    if (!gl) {
      queueMicrotask(() => setFailed(true))
      return
    }
    const program = link(gl, VERT, FRAG)
    if (!program) {
      queueMicrotask(() => setFailed(true))
      return
    }

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(program, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)
    gl.useProgram(program)
    const U = {}
    for (const name of UNIFORMS) U[name] = gl.getUniformLocation(program, name)

    let raf = 0
    let last = performance.now()
    let clock = 0
    let mShown = 0
    let igShown = 0
    let visible = true
    const ptr = { x: 0, y: 0, on: 0, nx: 0, ny: 0 }

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver((entries) => {
            visible = entries[entries.length - 1].isIntersecting
          })
        : null
    io?.observe(canvas)

    const rgb = (hex, fallback) => pcpHex(hex) ?? pcpHex(fallback) ?? [0, 0, 0]

    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.064, (now - last) / 1000)
      last = now
      if (!visible || (typeof document !== 'undefined' && document.hidden) || !gl) return
      const L = lookRef.current
      if (!still) clock += dt * L.speed
      const t = still ? 4 : clock % 600

      const { width: rw, height: rh } = rectRef.current
      const dpr = Math.min(rw < 720 ? 1 : 1.5, window.devicePixelRatio || 1)
      const cw = Math.max(1, Math.round(rw * dpr * L.quality))
      const ch = Math.max(1, Math.round(rh * dpr * L.quality))
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw
        canvas.height = ch
      }
      const aspect = cw / ch

      const currentPhase = phaseRef.current
      const since = now - phaseAtRef.current
      const k = (rate) => (still ? 1 : 1 - Math.exp(-dt * rate))

      const mTarget = currentPhase === 'load' ? pcpMorph(shownRef.current) : 4
      mShown += (mTarget - mShown) * k(currentPhase === 'load' && mTarget < mShown ? 30 : 8)
      if (currentPhase === 'load') igShown = 0
      else if (currentPhase === 'ignite') igShown = Math.max(igShown, clamp01(since / igniteMs))
      else igShown += (1 - igShown) * k(6)
      const lift = currentPhase === 'lift' ? clamp01(since / liftMs) : 0
      const rig = pcpRig(mShown, aspect)
      const ig = pcpIgnite(igShown, aspect)
      const loading = currentPhase === 'load'

      const target = pointerRef.current
      ptr.on += ((target && !still ? 1 : 0) - ptr.on) * k(4)
      if (target) {
        ptr.nx += (target.x - ptr.nx) * k(7)
        ptr.ny += (target.y - ptr.ny) * k(7)
      } else {
        ptr.nx += (0 - ptr.nx) * k(1.5)
        ptr.ny += (0 - ptr.ny) * k(1.5)
      }
      ptr.x = ptr.nx * (aspect * rig.zoom) * 0.5
      ptr.y = -ptr.ny * rig.zoom * 0.5

      const mode = loading ? 0 : ig.mode
      const breathe = still ? 0 : Math.sin(t * 1.3) * 0.025 * mode
      const zoomIn = still ? 1 : Math.exp(sm(lift) * 5.4)
      const starX = loading ? rig.ax : ig.x + ptr.x * 0.04 * mode
      const starY = loading ? rig.ay : ig.y + ptr.y * 0.04 * mode
      const starR = (loading ? HEAD_R : ig.r) * (1 + breathe) * zoomIn
      const fade = 1 - lift
      const comet = loading ? 1 : ig.comet

      const C = L.colors
      gl.viewport(0, 0, cw, ch)
      gl.uniform2f(U.uRes, cw, ch)
      gl.uniform1f(U.uZoom, rig.zoom)
      gl.uniform1f(U.uTime, t)
      gl.uniform2f(U.uApex, loading ? rig.ax : ig.x, loading ? rig.ay : ig.y)
      gl.uniform1f(U.uBeta, rig.beta)
      gl.uniform1f(U.uPhi, rig.phi)
      gl.uniform1f(U.uRho0, rig.rho0)
      gl.uniform1f(U.uKv, rig.kv * (1 + (loading ? 0 : ig.retract) * 5))
      gl.uniform1f(U.uVf, rig.vf)
      gl.uniform1f(U.uNarrow, rig.narrow)
      gl.uniform1f(U.uWave, rig.wave)
      gl.uniform1f(U.uBulge, rig.bulge)
      gl.uniform1f(U.uEdge, rig.edge)
      gl.uniform1f(U.uClosed, rig.closed)
      gl.uniform1f(U.uComet, comet)
      gl.uniform1f(U.uLines, (loading ? rig.lines : ig.lines) * fade)
      gl.uniform1f(U.uLineDir, pcpHead(aspect).tail)
      gl.uniform2f(U.uStarC, starX, starY)
      gl.uniform1f(U.uStarR, starR)
      gl.uniform1f(U.uStarAmt, loading ? rig.star : 1)
      gl.uniform1f(U.uStarMode, mode)
      gl.uniform1f(
        U.uStarRot,
        (loading ? 0 : ig.rot) + (still ? 0 : Math.sin(t * 0.3) * 0.05 * mode)
      )
      gl.uniform1f(U.uSwirl, mode * (0.55 + (still ? 0 : Math.sin(t * 0.7) * 0.08)))
      gl.uniform2f(
        U.uTilt,
        (0.32 - ptr.nx * 0.4 * ptr.on) * mode * fade,
        (0.22 + ptr.ny * 0.34 * ptr.on) * mode * fade
      )
      gl.uniform1f(U.uHoleOpen, L.hole ? (still ? lift : sm(clamp01(lift / 0.4))) : 0)
      gl.uniform1f(U.uBloom, loading || still ? 0 : ig.bloom * (1 - lift))
      let flash = 0
      if (!L.hole && currentPhase === 'lift') flash = still ? lift : sm(clamp01((lift - 0.5) / 0.5))
      if (loading && cycleRef.current > 0 && !still) flash = Math.exp(-since / 450)
      gl.uniform1f(U.uFlash, flash)
      gl.uniform3f(U.uPtr, ptr.x, ptr.y, ptr.on * (loading ? 1 : 1 - mode))
      gl.uniform3fv(U.uBg, rgb(C.background, DEFAULT_PALETTE.background))
      gl.uniform3fv(U.uBlue, rgb(C.blue, DEFAULT_PALETTE.blue))
      gl.uniform3fv(U.uViolet, rgb(C.violet, DEFAULT_PALETTE.violet))
      gl.uniform3fv(U.uMagenta, rgb(C.magenta, DEFAULT_PALETTE.magenta))
      gl.uniform3fv(U.uCyan, rgb(C.cyan, DEFAULT_PALETTE.cyan))
      gl.uniform3fv(U.uGold, rgb(C.gold, DEFAULT_PALETTE.gold))
      gl.uniform1f(U.uExposure, L.exposure)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    raf = requestAnimationFrame(frame)

    const onLost = (e) => {
      e.preventDefault()
      cancelAnimationFrame(raf)
      raf = 0
    }
    const onRestored = () => setGeneration((g) => g + 1)
    canvas.addEventListener('webglcontextlost', onLost)
    canvas.addEventListener('webglcontextrestored', onRestored)

    return () => {
      cancelAnimationFrame(raf)
      io?.disconnect()
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      if (gl && !gl.isContextLost()) {
        gl.deleteProgram(program)
        gl.deleteBuffer(buffer)
      }
    }
  }, [still, generation, igniteMs, liftMs])

  React.useEffect(() => {
    if (phase === 'ignite') {
      const t = setTimeout(() => setPhase('reveal'), igniteMs)
      return () => clearTimeout(t)
    }
    if (phase === 'reveal') {
      const t = setTimeout(() => setPhase('lift'), holdMs)
      return () => clearTimeout(t)
    }
    if (phase === 'lift') {
      const t = setTimeout(() => {
        if (loop) {
          setCycle((c) => c + 1)
          setPhase('load')
        } else {
          setPhase('done')
          onCompleteRef.current?.()
        }
      }, liftMs)
      return () => clearTimeout(t)
    }
  }, [phase, loop, igniteMs, holdMs, liftMs])

  const onActivate = () => {
    if (phase === 'load') rushRef.current = true
    else if (phase === 'ignite') setPhase('reveal')
    else if (phase === 'reveal') setPhase('lift')
  }

  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = rectRef.current
    if (!r.width || !r.height) return
    pointerRef.current = {
      x: ((e.clientX - r.left) / r.width) * 2 - 1,
      y: ((e.clientY - r.top) / r.height) * 2 - 1,
    }
  }

  const onPointerLeave = () => {
    pointerRef.current = null
  }

  if (phase === 'done' && !loop) return null

  const u = Math.min(box.w, box.h)

  return (
    <div
      ref={rootRef}
      className={'pcp-root ' + className}
      data-phase={phase}
      data-hole={hole}
      data-gl={!failed}
      style={{
        height,
        '--pcp-u': u + 'px',
        '--pcp-bg': colors.background,
        '--pcp-blue': colors.blue,
        '--pcp-violet': colors.violet,
        '--pcp-magenta': colors.magenta,
        '--pcp-cyan': colors.cyan,
        '--pcp-gold': colors.gold,
      }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <style>{PCP_CSS}</style>

      <div
        className="pcp-gate"
        role="status"
        aria-label="Loading portfolio"
        tabIndex={0}
        onClick={onActivate}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onActivate()
          }
        }}
      >
        {failed ? (
          <div className="pcp-layer pcp-fallback" aria-hidden="true">
            <svg className="pcp-fbstar" viewBox="-1 -1 2 2">
              <path d={SPARK} />
            </svg>
          </div>
        ) : (
          <canvas key={generation} ref={canvasRef} className="pcp-canvas" aria-hidden="true" />
        )}

        <div className="pcp-bar pcp-bar-top" />
        <div className="pcp-bar pcp-bar-bot" />
      </div>
    </div>
  )
}
