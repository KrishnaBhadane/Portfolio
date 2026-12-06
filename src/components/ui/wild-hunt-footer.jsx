import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { CONTACT_EMAIL, WHATSAPP_URL } from '../../data/socialLinks'
import { useSectionScrollFade } from '../../hooks/useScrollFade'

const DEFAULT_COLUMNS = [
  {
    title: 'Navigation',
    links: [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Education', href: '#education' },
      { label: 'Projects', href: '#projects' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Focus',
    links: [
      { label: 'Frontend Craft', href: '#about' },
      { label: 'UI/UX Design', href: '#about' },
      { label: 'Tech Stack', href: '#about' },
    ],
  },
  {
    title: 'Elsewhere',
    links: [
      { label: 'GitHub', href: 'https://github.com/KrishnaBhadane' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/krushna-bhadane-015963386/' },
      { label: 'Instagram', href: 'https://www.instagram.com/krishnabhadane24/?hl=en' },
      { label: "Let's Talk →", href: '#contact' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, rawCase: true },
      { label: 'Message on WhatsApp', href: WHATSAPP_URL },
    ],
  },
]

const SANS_STACK = '"Plus Jakarta Sans", "Inter", system-ui, sans-serif'

const WHF_GLYPHS = {
  A: '15:00000000000c00fc01fc003c003c083c183c183c183c183c303c3ffc303c303c303c303c3038e03080000000',
  B: '15:00000800dfc0ffe078e0787078707860786078007fe07ff078787838781878187818780078007fc000000000',
  C: '14:000001e007f80ff810783000700070007100700070007000700070007100700078007c003fe01fc00f800000',
  D: '15:00000800dfc0ffe078f878787838781878187818781878187818781878187818781078007f807f0000000000',
  E: '14:000001e007f80ff810783000700070007000700071e073e0700070007000700078007c003fe01fc00f800000',
  F: '14:000004007ffc5ff01c001c001c001c001c001c001fe01fc01c001c001c001c001c001c001c00380070000000',
  G: '15:000001e007f80ff8107830007000700070007000700070fc701c701c701c701c78187c003fe01fc00f800000',
  H: '15:00000000d80cf81c783c783c783c783c783c783c7ffc7ffc783c783c783c783c783c783c7038603000000000',
  I: '10:0000407c05c01c01c81c01c01c01c01c81c01c01c01c01c01c01c01c03f0100000',
  J: '12:0000080fe1fc03803a03803803803803a0380380380380380380380380b03e07c0',
  K: '15:00000000d81cf838787078e078e079c07b807b007f007e007f007b807bc079e078f07878703c601800000000',
  L: '14:00000000d800f800780078007800780078007800780078007800780078007800780078007fe07fc000000000',
  M: '18:00000000006ff8057dc073ce073c6073ce073ce073ce073ce073ce073ce073ce073ce073ce073ce0738e0630c04000000000',
  N: '15:00000000d80cf81c783c7c3c7c3c7e3c7e3c7f3c7b3c7bbc79fc78fc78fc787c787c783c7038603000000000',
  O: '15:0000000007f00ff8007c307c313c711c711c711c729c739c711c711c711c791c78187c103fe01fc000000000',
  P: '15:00000800dfe0fff0787878387818781878187818781078007f807f0078007800780078007000e000c0000000',
  Q: '15:0000000007f00ff8007c307c313c711c711c711c729c739c711c711c711c791c78187cd03fe01ff00038001c',
  R: '15:00000800dfe0fff0787878387818781878187818780078007f807fc079e078e078707878703c601800000000',
  S: '14:0000000007f00ff8107030003000300038003e001fc00ff000f8007800380018001838107fc03fc000000000',
  T: '15:000000803ffc7ff803800380038003800380038003800380038003800380038003800380038007000e000000',
  U: '15:00000000d80cf81c783c783c783c783c783c783c783c783c783c783c783c7c3c3c3c3e3c1ff80ff00f800000',
  V: '15:00000000d008f01870187018701870187018701870187018701878187c107e003e001f000f80070000000000',
  W: '19:0000010000f061870e3871e3871e3871e3871e3871e3871e3871e3871e3871e3879e3879f307df303ffa01f7e01e3c00c3800810000000',
  X: '15:00000000100c381c3c381c301e700e6007e007c0038003c003c007e00ee00c701c7018383838301000000000',
  Y: '15:00000008d818f8387838783878387838783878387c387c383ff81ff80fb80038003800380038003003e007c0',
  Z: '14:000000003ff87ffc001c00380070006000e001c007c00fc0070006000e001c00180038003ff83ff800000000',
  0: '13:0000000007e00fe011f030f0707070707070707070707070707070707070707078607c403f803f0000000000',
  1: '11:0000200600e00e00e00e00e00e00e00e00e00e00e00e00e00e00e00e03f8080000',
  2: '13:0000000007e00ff0107020300030003000200040000000000000000000000000000020003ff03ff000000000',
  3: '13:000000001f803fc000e00060006000600040000007c007e000f0007000300030003030207f801f0000000000',
  4: '14:000000100030007000f001f003f0037007700e700c701c70387030707ff80070007000700070006000400000',
  5: '13:000000000ff01fc0100030003000300030003fc03fe000f00070003000300030003030207f803f0000000000',
  6: '13:0000000007e00fe010e03000300070007000700077e077f07070703070307030703078203fc01f8000000000',
  7: '13:000000003ff87ff00010003000200060006000c000c000c00180018001800300030003000600040000000000',
  8: '13:00000000078007c018c018c018c018c01c001e000f00078001e010e030603060306038403f001f0000000000',
  9: '13:0000000007c00fe020f0207060306030703078307ff03f300030003000300030002018403f801f0000000000',
  '&': '15:000000000f801f8031c031c030803180390038001c000e000700238023c861f070f070783ebc1f1800000000',
  '.': '4:000000000000000004f640',
  '-': '8:000000000000000000003e7c00000000000000000000',
  "'": '4:0026640000000000000000',
  '!': '6:00001838787878787878787878706000000030300000',
}

const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60,
  28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7,
  39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21,
]

const WHF_ROWS = 22
const WHF_SPAN = 0.28

function whfDecode(packed) {
  const i = packed.indexOf(':')
  const w = parseInt(packed.slice(0, i), 10)
  const hex = packed.slice(i + 1)
  const nd = (w + 3) >> 2
  const rows = []
  for (let r = 0; r < WHF_ROWS; r++) {
    const v = parseInt(hex.slice(r * nd, (r + 1) * nd) || '0', 16)
    let s = ''
    for (let c = 0; c < w; c++) s += (v >> (nd * 4 - 1 - c)) & 1 ? '#' : '.'
    rows.push(s)
  }
  return { w, rows }
}

function whfPack(rows) {
  const w = rows[0] ? rows[0].length : 0
  const nd = (w + 3) >> 2
  let hex = ''
  for (let r = 0; r < WHF_ROWS; r++) {
    let v = 0
    const row = rows[r] || ''
    for (let c = 0; c < nd * 4; c++) v = (v << 1) | (row[c] === '#' ? 1 : 0)
    hex += v.toString(16).padStart(nd, '0')
  }
  return w + ':' + hex
}

function whfCompose(word, glyphs, tracking) {
  const cells = []
  let x = 0
  const gap = Math.max(0, Math.round(tracking))
  const chars = Array.from(word.toUpperCase())
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i]
    if (ch === ' ') {
      x += 6 + gap
      continue
    }
    const packed = glyphs[ch]
    if (!packed) continue
    const g = whfDecode(packed)
    for (let r = 0; r < WHF_ROWS; r++) {
      const row = g.rows[r]
      for (let c = 0; c < g.w; c++) if (row[c] === '#') cells.push(x + c, r)
    }
    x += g.w + gap
  }
  return { cols: Math.max(0, x - gap), cells }
}

function whfDissolve(yFrac, start, span) {
  const s = Math.min(0.95, Math.max(0, start))
  const w = Math.max(0.02, span)
  const t = Math.min(1, Math.max(0, (yFrac - s) / w))
  const e = t * t * (3 - 2 * t)
  return e * e * (3 - 2 * e)
}

function whfHash(i, b) {
  let h = (Math.imul(i, 374761393) + Math.imul(b, 668265263)) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

function whfSwash(W, H, over) {
  const o = Math.max(0, over)
  const p = (x, y) => (x * W).toFixed(1) + ' ' + (y * H).toFixed(1)
  const l = (x, y) => (x * o).toFixed(1) + ' ' + (y * H).toFixed(1)
  const r = (x, y) => (W + x * o).toFixed(1) + ' ' + (y * H).toFixed(1)
  return (
    'M ' +
    l(-1, 0.84) +
    ' C ' +
    l(-0.3, 1.08) +
    ' ' +
    l(1.1, 1.04) +
    ' ' +
    l(0.85, 0.72) +
    ' C ' +
    l(0.7, 0.5) +
    ' ' +
    l(-0.55, 0.44) +
    ' ' +
    l(-0.4, 0.62) +
    ' C ' +
    l(-0.25, 0.82) +
    ' ' +
    p(0.2, 0.92) +
    ' ' +
    p(0.42, 0.66) +
    ' C ' +
    p(0.58, 0.46) +
    ' ' +
    p(0.72, 0.1) +
    ' ' +
    p(0.86, 0.16) +
    ' C ' +
    p(0.98, 0.21) +
    ' ' +
    p(0.9, 0.44) +
    ' ' +
    p(0.8, 0.36) +
    ' C ' +
    p(0.73, 0.3) +
    ' ' +
    p(0.84, 0.04) +
    ' ' +
    r(0, 0.18) +
    ' C ' +
    r(0.85, 0.27) +
    ' ' +
    r(0.98, 0.52) +
    ' ' +
    r(0.35, 0.72)
  )
}

const WHF_CSS = `
.whf-root {
  position: relative; width: 100%; overflow: hidden; isolation: isolate; container-type: inline-size;
  height: var(--whf-height, clamp(560px, 76svh, 740px));
  background: var(--whf-bg); color: var(--whf-ink); -webkit-font-smoothing: antialiased;
  font-family: var(--whf-font); --whf-pad: clamp(20px, 3.6vw, 56px); --whf-ease: cubic-bezier(.65, 0, .2, 1);
}
.whf-root, .whf-root * { box-sizing: border-box; }
.whf-top-border {
  position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 88%; height: 2px; z-index: 7; pointer-events: none;
  opacity: 0.85;
  background: linear-gradient(
    90deg,
    rgba(0, 0, 0, 0) 0%,
    rgba(56, 189, 248, 0.25) 26%,
    rgba(125, 211, 252, 0.6) 50%,
    rgba(56, 189, 248, 0.25) 74%,
    rgba(0, 0, 0, 0) 100%
  );
}
.whf-top-glow {
  position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: 86%; height: 120px;
  z-index: 1; pointer-events: none;
  background: radial-gradient(ellipse 68% 90% at 50% 0%, rgba(56, 189, 248, 0.16) 0%, rgba(37, 99, 235, 0.05) 48%, rgba(0, 0, 0, 0) 80%);
}
.whf-picture {
  position: absolute; left: 0; top: 0; width: 100%; overflow: hidden; z-index: 0; pointer-events: none;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.45) 18%, #000000 44%);
  mask-image: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.45) 18%, #000000 44%);
}
.whf-atmosphere {
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse 48% 70% at 14% 38%, rgba(56, 189, 248, 0.16) 0%, rgba(37, 99, 235, 0.06) 46%, transparent 76%),
    radial-gradient(ellipse 48% 70% at 86% 34%, rgba(251, 191, 36, 0.15) 0%, rgba(245, 158, 11, 0.05) 46%, transparent 76%),
    radial-gradient(ellipse 70% 50% at 50% 15%, rgba(56, 189, 248, 0.06) 0%, transparent 72%);
}
.whf-dither { position: absolute; left: 0; top: 0; image-rendering: pixelated; image-rendering: crisp-edges; display: block; max-width: none; pointer-events: none; }
.whf-grain { position: absolute; inset: 0; width: 100%; height: 100%; display: block; max-width: none; z-index: 2; pointer-events: none; mix-blend-mode: overlay; }
.whf-word { position: absolute; left: 0; top: 0; display: block; max-width: none; z-index: 4; pointer-events: none; }
.whf-swash { position: absolute; left: 0; top: 0; overflow: visible; z-index: 5; pointer-events: none; display: block; }
.whf-swash path { fill: none; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.whf-swash .whf-cut { stroke: var(--whf-bg); stroke-width: 5.5; }
.whf-swash .whf-pen { stroke: url(#whfSwashGrad); stroke-width: 1.4; }
.whf-foot {
  position: absolute; left: 0; right: 0; bottom: 0; z-index: 6; padding: 0 var(--whf-pad) 24px;
  font-size: 10.5px; line-height: 1.65; letter-spacing: .15em; text-transform: uppercase;
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)) auto; column-gap: 24px; row-gap: 0; align-items: start;
}
.whf-col h2, .whf-col h3 { margin: 0 0 .45em; font-size: 10px; font-weight: 600; letter-spacing: .22em; color: rgba(147, 197, 253, 0.75); }
.whf-col ul { list-style: none; margin: 0; padding: 0; }
.whf-col li + li { margin-top: 0; }
.whf-col a, .whf-up {
  display: inline-flex; align-items: center; min-width: 48px; min-height: 48px; padding: 0 2px;
  color: #ffffff; text-decoration: none; opacity: .85; background: none; border: 0; cursor: pointer;
  font: inherit; font-weight: 600; letter-spacing: .12em; text-transform: uppercase;
  background-image: linear-gradient(90deg, #7dd3fc, #fbbf24); background-size: 0% 1px;
  background-repeat: no-repeat; background-position: 0 calc(100% - 12px); transition: opacity .25s ease, background-size .35s var(--whf-ease);
}
.whf-col a.whf-raw { text-transform: none; letter-spacing: .04em; }
.whf-col a:hover, .whf-up:hover { opacity: 1; background-size: 100% 1px; }
.whf-col a:focus-visible, .whf-up:focus-visible { outline: 1px solid #7dd3fc; outline-offset: 3px; opacity: 1; }
.whf-up { justify-self: end; white-space: nowrap; }
.whf-up::before { content: "↑"; display: inline-block; margin-right: .6em; color: #fcd34d; transition: transform .35s var(--whf-ease); }
.whf-up:hover::before { transform: translateY(-2px); }
.whf-legal {
  grid-column: 1 / -1; display: flex; align-items: center; justify-content: space-between; gap: 16px;
  margin-top: 22px; padding-top: 14px; border-top: 1px dotted rgba(255, 255, 255, 0.2);
  font-size: 10px; letter-spacing: .12em; text-transform: none; line-height: 1.55;
}
.whf-sig { display: flex; align-items: center; gap: 12px; }
.whf-sig svg { width: 14px; height: 14px; display: block; fill: none; stroke-width: 1.1; opacity: .9; }
.whf-sig span { color: #ffffff; font-weight: 600; letter-spacing: .14em; white-space: nowrap; }
.whf-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@container (max-width: 960px) {
  .whf-foot { grid-template-columns: repeat(4, minmax(0, 1fr)); row-gap: 14px; }
  .whf-up { grid-column: 1 / -1; justify-self: start; }
}
@container (max-width: 720px) {
  .whf-foot { grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 14px; padding-bottom: 18px; }
  .whf-legal { margin-top: 10px; }
}
@media (max-width: 719px) {
  .whf-root { height: 780px; }
}
.whf-mobile-sub {
  position: absolute; left: 0; right: 0; z-index: 5; pointer-events: none;
  display: none; justify-content: center; align-items: center; gap: 10px;
  font-size: 10px; font-weight: 500; letter-spacing: 0.44em; text-transform: uppercase;
  color: rgba(212, 212, 216, 0.72);
}
@media (max-width: 719px) {
  .whf-mobile-sub { display: flex; }
}
@media (prefers-reduced-motion: reduce) {
  .whf-col a, .whf-up, .whf-up::before { transition: none !important; }
}
`

export default function WildHuntFooter({
  wordmark = 'KRUSHNA',
  imageHeight = 0.56,
  dissolve = 0.34,
  columns = DEFAULT_COLUMNS,
  legal = '© 2026 KRUSHNA BHADANE',
  backToTop = true,
  sigils = true,
  tracking = 2,
  grain = 0.3,
  interactive = true,
  fontFamily = SANS_STACK,
  height = 'clamp(560px, 76svh, 740px)',
  className = '',
  onNavigate,
}) {
  const colors = { background: '#000000', ink: '#ffffff' }
  const { ref: scrollRef, contentStyle } = useSectionScrollFade({
    bottomAnchored: true,
    offset: ['start 99%', 'start 66%'],
  })
  const rootRef = useRef(null)
  const pictureRef = useRef(null)
  const ditherRef = useRef(null)
  const wordRef = useRef(null)
  const grainRef = useRef(null)
  const swashRef = useRef(null)
  const subRef = useRef(null)
  const footRef = useRef(null)

  const opts = useRef({ colors, wordmark, imageHeight, dissolve, tracking, grain, interactive, fontFamily })
  const key = [wordmark, imageHeight, dissolve, tracking, grain, interactive, fontFamily].join('|')

  useEffect(() => {
    opts.current = { colors, wordmark, imageHeight, dissolve, tracking, grain, interactive, fontFamily }
  })

  useEffect(() => {
    const root = rootRef.current
    const picture = pictureRef.current
    const dcv = ditherRef.current
    const wcv = wordRef.current
    const gcv = grainRef.current
    const swash = swashRef.current
    if (!root || !picture || !dcv || !wcv || !gcv || !swash) return

    const dctx = dcv.getContext('2d')
    const wctx = wcv.getContext('2d')
    const gctx = gcv.getContext('2d')
    if (!dctx || !wctx || !gctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches
    const paths = Array.from(swash.querySelectorAll('path'))

    let w = 0
    let h = 0
    let dpr = 1
    let bandH = 0
    let pixel = 4
    let dcols = 0
    let drows = 0
    let dimg = null
    let wob = new Float32Array(0)
    let cell = 8
    let cols = 0
    let cells = []
    let box = { x: 0, y: 0, w: 0, h: 0 }
    let px = -1e5
    let py = -1e5
    let inside = false
    let heat = 0
    let heatAt = 0
    let raf = 0
    let visible = true
    let awake = true
    let alive = true
    const bg = [0, 0, 0]
    const fallback = {}

    const glyphFor = (ch) => {
      if (WHF_GLYPHS[ch]) return WHF_GLYPHS[ch]
      if (fallback[ch]) return fallback[ch]
      const c = document.createElement('canvas')
      c.width = 40
      c.height = WHF_ROWS
      const x = c.getContext('2d', { willReadFrequently: true })
      if (!x) return ''
      x.font = 'bold 20px ' + opts.current.fontFamily
      x.textBaseline = 'alphabetic'
      const width = Math.min(36, Math.ceil(x.measureText(ch).width))
      if (width <= 0) return ''
      x.fillStyle = '#000'
      x.fillText(ch, 1, 20)
      const d = x.getImageData(0, 0, c.width, c.height).data
      const rows = []
      for (let r = 0; r < WHF_ROWS; r++) {
        let s = ''
        for (let cx = 0; cx < width + 2; cx++) s += d[(r * c.width + cx) * 4 + 3] > 110 ? '#' : '.'
        rows.push(s)
      }
      fallback[ch] = whfPack(rows)
      return fallback[ch]
    }

    let boxLeft = 0
    let boxTop = 0

    const layout = () => {
      const o = opts.current
      const rect = root.getBoundingClientRect()
      boxLeft = rect.left
      boxTop = rect.top
      w = Math.max(1, Math.round(rect.width))
      h = Math.max(1, Math.round(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const narrow = w < 720
      const pad = Math.round(Math.max(20, Math.min(56, w * 0.036)))

      const glyphs = {}
      for (const ch of Array.from(o.wordmark.toUpperCase())) {
        if (ch !== ' ' && !glyphs[ch]) glyphs[ch] = glyphFor(ch)
      }
      const composed = whfCompose(o.wordmark, glyphs, o.tracking)
      cols = Math.max(1, composed.cols)
      cells = composed.cells

      const frac = Math.min(0.75, Math.max(0.3, narrow ? 0.48 : o.imageHeight))
      bandH = Math.round(h * frac)
      const footH = footRef.current ? footRef.current.offsetHeight : 0

      const zoneTop = Math.round(narrow ? 42 : Math.max(48, bandH * 0.28))
      const zoneBottom = h - footH - (narrow ? 22 : 24)
      const zoneH = Math.max(60, zoneBottom - zoneTop)
      const sidePad = narrow ? 14 : pad + 30

      cell = narrow
        ? Math.max(2, Math.min((w - sidePad * 2) / cols, (zoneH * 0.68) / WHF_ROWS))
        : Math.max(2, Math.floor(Math.min((w - sidePad * 2) / cols, (zoneH * 0.84) / WHF_ROWS)))
      const bw = Math.round(cols * cell)
      const bh = Math.round(WHF_ROWS * cell)
      box = {
        x: Math.round((w - bw) / 2),
        y: Math.round(zoneTop + (zoneH - bh) * (narrow ? 0.36 : 0.48)),
        w: bw,
        h: bh,
      }

      if (subRef.current) {
        subRef.current.style.top = box.y + bh + 12 + 'px'
      }

      picture.style.height = bandH + 'px'

      pixel = Math.max(3, Math.min(6, Math.round(cell / 2)))
      dcols = Math.ceil(w / pixel)
      drows = Math.ceil(bandH / pixel)
      dcv.width = dcols
      dcv.height = drows
      dcv.style.width = dcols * pixel + 'px'
      dcv.style.height = drows * pixel + 'px'
      dimg = dctx.createImageData(dcols, drows)
      wob = new Float32Array(dcols)
      for (let x = 0; x < dcols; x++) {
        const u = x / dcols
        wob[x] =
          0.07 * Math.sin(u * 11.3 + 1.7) +
          0.045 * Math.sin(u * 29.1 + 0.4) +
          0.03 * Math.sin(u * 71 + 2.9) +
          0.02 * Math.sin(u * 163 + 0.8)
      }

      const m = 4 * cell
      wcv.width = Math.round((bw + m * 2) * dpr)
      wcv.height = Math.round((bh + m * 2) * dpr)
      wcv.style.width = bw + m * 2 + 'px'
      wcv.style.height = bh + m * 2 + 'px'
      wcv.style.transform = 'translate(' + (box.x - m) + 'px,' + (box.y - m) + 'px)'

      swash.style.width = bw + 'px'
      swash.style.height = bh + 'px'
      swash.style.transform = 'translate(' + box.x + 'px,' + box.y + 'px)'
      swash.setAttribute('viewBox', '0 0 ' + bw + ' ' + bh)
      const d = whfSwash(bw, bh, Math.min(bw * 0.14, 110, Math.max(20, box.x - pad - 8)))
      for (const p of paths) p.setAttribute('d', d)

      gcv.width = narrow ? 1 : Math.round(w)
      gcv.height = narrow ? 1 : Math.round(h)
      gctx.setTransform(1, 0, 0, 1, 0, 0)
      gctx.clearRect(0, 0, gcv.width, gcv.height)
      if (o.grain > 0 && !narrow) {
        const tile = document.createElement('canvas')
        tile.width = 160
        tile.height = 160
        const g = tile.getContext('2d')
        if (g) {
          const id = g.createImageData(160, 160)
          for (let i = 0; i < id.data.length; i += 4) {
            const v = 80 + Math.random() * 175
            id.data[i] = id.data[i + 1] = id.data[i + 2] = v
            id.data[i + 3] = Math.random() < 0.65 ? 0 : 255
          }
          g.putImageData(id, 0, 0)
          const pattern = gctx.createPattern(tile, 'repeat')
          if (pattern) {
            gctx.globalAlpha = Math.min(1, o.grain) * 0.34
            gctx.fillStyle = pattern
            gctx.fillRect(0, 0, w, h)
          }
        }
        gctx.globalAlpha = 1
      }
      awake = true
    }

    const now0 = () => performance.now()
    const smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t))

    const drawDither = () => {
      if (!dimg) return
      const o = opts.current
      const data = dimg.data
      const start = Math.min(0.7, Math.max(0.1, o.dissolve))
      const R = Math.max(90, Math.min(220, w * 0.15))
      const hot = heat > 0.001 && inside
      let i = 0

      for (let y = 0; y < drows; y++) {
        const yf = (y + 0.5) / drows
        const yp = (y + 0.5) * pixel
        for (let x = 0; x < dcols; x++, i += 4) {
          let f = whfDissolve(yf + wob[x], start, WHF_SPAN)
          if (hot) {
            const dx = (x + 0.5) * pixel - px
            const dy = yp - py
            const d = Math.sqrt(dx * dx + dy * dy)
            if (d < R) f -= heat * smooth(1 - d / R) * 0.98
          }
          const on = (BAYER[(x & 7) | ((y & 7) << 3)] + 0.5) * 0.78 + whfHash(x + y * 4099, 0) * 14 < f * 64
          data[i] = bg[0]
          data[i + 1] = bg[1]
          data[i + 2] = bg[2]
          data[i + 3] = on ? 255 : 0
        }
      }
      dctx.putImageData(dimg, 0, 0)
    }

    const drawWord = (now) => {
      const m = 4 * cell
      wctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      wctx.clearRect(0, 0, wcv.width, wcv.height)

      const grad = wctx.createLinearGradient(m, m, m + cols * cell, m + WHF_ROWS * cell)
      grad.addColorStop(0, '#e0f2fe')
      grad.addColorStop(0.28, '#ffffff')
      grad.addColorStop(0.72, '#ffffff')
      grad.addColorStop(1, '#fef3c7')
      wctx.fillStyle = grad

      const bucket = Math.floor(now / 70)
      const R = Math.max(70, Math.min(160, w * 0.1))
      const hot = heat > 0.001 && !reduced
      const lx = px - box.x
      const ly = py - box.y

      const cellDraw = Math.ceil(cell * 10) / 10
      for (let i = 0; i < cells.length; i += 2) {
        const cx = cells[i]
        const cy = cells[i + 1]
        const yp = (cy + 0.5) * cell
        let dx = 0
        let dy = 0
        if (hot) {
          const ddx = (cx + 0.5) * cell - lx
          const ddy = yp - ly
          const d = Math.sqrt(ddx * ddx + ddy * ddy)
          if (d < R) {
            const k = heat * (1 - d / R)
            const r1 = whfHash(i, bucket)
            const r2 = whfHash(i + 7919, bucket)
            if (r1 < 0.1 * k) continue
            dx = Math.round((r1 * 2 - 1) * 2.4 * k)
            dy = Math.round((r2 * 2 - 1) * 1.6 * k)
          }
        }
        if (dx || dy) {
          wctx.globalAlpha = 0.22
          wctx.fillRect(m + cx * cell, m + cy * cell, cellDraw, cellDraw)
          wctx.globalAlpha = 1
        }
        wctx.fillRect(m + (cx + dx) * cell, m + (cy + dy) * cell, cellDraw, cellDraw)
      }
    }

    let ditherDirty = true

    const draw = (now) => {
      const canInteract = inside && opts.current.interactive && finePointer && !reduced
      const target = canInteract ? 1 : 0
      const dt = Math.min(0.05, (now - heatAt) / 1000)
      heatAt = now
      heat += (target - heat) * Math.min(1, dt * (target ? 9 : 6))
      if (Math.abs(target - heat) < 0.01) heat = target

      const isHot = heat > 0.001
      if (ditherDirty || isHot) {
        drawDither()
        drawWord(now)
        ditherDirty = isHot
      }
      awake = isHot || canInteract
    }

    const loop = () => {
      raf = 0
      if (!visible || !alive) return
      draw(now0())
      if (awake) raf = requestAnimationFrame(loop)
    }

    const wake = () => {
      awake = true
      if (!raf && visible && alive) raf = requestAnimationFrame(loop)
    }

    const onEnter = () => {
      if (!opts.current.interactive || !finePointer || reduced) return
      const b = root.getBoundingClientRect()
      boxLeft = b.left
      boxTop = b.top
    }

    const onMove = (e) => {
      if (!opts.current.interactive || !finePointer || reduced) return
      px = e.clientX - boxLeft
      py = e.clientY - boxTop
      inside = true
      ditherDirty = true
      wake()
    }

    const onLeave = () => {
      inside = false
      wake()
    }

    layout()
    heatAt = now0()
    draw(now0())
    wake()

    root.addEventListener('pointerenter', onEnter)
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerleave', onLeave)

    const ro = new ResizeObserver(() => {
      layout()
      ditherDirty = true
      wake()
    })
    ro.observe(root)

    const io = new IntersectionObserver(
      (entries) => {
        const en = entries[0]
        visible = en ? en.isIntersecting : true
        if (visible) wake()
      },
      { threshold: [0, 0.2] }
    )
    io.observe(root)

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!alive) return
        layout()
        wake()
      })
    }

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      root.removeEventListener('pointerenter', onEnter)
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
    }
  }, [key])

  const handleLinkClick = (e, href) => {
    if (!href) return
    if (href.startsWith('#')) {
      e.preventDefault()
      const id = href.slice(1)
      if (onNavigate) {
        onNavigate(id)
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  const toTop = () => {
    if (onNavigate) {
      onNavigate('home')
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer
      ref={(node) => {
        rootRef.current = node
        scrollRef.current = node
      }}
      className={'whf-root ' + className}
      style={{
        '--whf-height': height,
        '--whf-bg': colors.background,
        '--whf-ink': colors.ink,
        '--whf-font': fontFamily,
      }}
    >
      <style>{WHF_CSS}</style>

      {/* Minimal gradient blue top border blending into black background */}
      <div className="whf-top-border" aria-hidden="true" />
      <div className="whf-top-glow" aria-hidden="true" />

      <motion.div style={contentStyle} className="relative h-full w-full">
        {/* Pure black atmospheric top band with subtle blue-left & gold-right glow + Bayer dither */}
        <div className="whf-picture" ref={pictureRef} aria-hidden="true">
          <div className="whf-atmosphere" />
          <canvas className="whf-dither" ref={ditherRef} />
        </div>

        <canvas className="whf-grain" ref={grainRef} aria-hidden="true" />

        {/* Pixel-cell bold white wordmark (with hover pixel scatter) */}
        <canvas className="whf-word" ref={wordRef} aria-hidden="true" />

        {/* Calligraphic blue-to-gold swash carving across wordmark */}
        <svg className="whf-swash" ref={swashRef} aria-hidden="true">
          <defs>
            <linearGradient id="whfSwashGrad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="48%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
          </defs>
          <path className="whf-cut" />
          <path className="whf-pen" transform="translate(1.6 -1.6)" />
          <path className="whf-pen" transform="translate(0.8 -0.8)" />
          <path className="whf-pen" />
        </svg>

        <span className="whf-sr">{wordmark}</span>

        <div ref={subRef} className="whf-mobile-sub" aria-hidden="true">
          <span className="h-[1px] w-4 bg-gradient-to-r from-transparent to-sky-300/60" />
          <span>Bhadane</span>
          <span className="h-[1px] w-4 bg-gradient-to-l from-transparent to-amber-300/60" />
        </div>

        <div className="whf-foot" ref={footRef}>
          {columns.map((col) => (
            <nav className="whf-col" key={col.title} aria-label={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map((l) => {
                  const isExternal = l.href?.startsWith('http')
                  return (
                    <li key={l.label}>
                      <a
                        href={l.href || '#'}
                        className={l.rawCase ? 'whf-raw' : undefined}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noreferrer noopener' : undefined}
                        onClick={(e) => handleLinkClick(e, l.href)}
                      >
                        {l.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
          ))}

          {backToTop ? (
            <button
              type="button"
              className="whf-up"
              aria-label="Back to top"
              onClick={toTop}
            >
              Back to top
            </button>
          ) : (
            <span />
          )}

        <div className="whf-legal">
          <div className="whf-sig">
            {sigils ? (
              <>
                <svg viewBox="-8 -8 16 16" stroke="#7dd3fc" aria-hidden="true">
                  {Array.from({ length: 12 }, (_, i) => {
                    const a = (i / 12) * Math.PI * 2
                    return (
                      <line
                        key={i}
                        x1={(Math.cos(a) * 2.2).toFixed(2)}
                        y1={(Math.sin(a) * 2.2).toFixed(2)}
                        x2={(Math.cos(a) * 7).toFixed(2)}
                        y2={(Math.sin(a) * 7).toFixed(2)}
                      />
                    )
                  })}
                </svg>
                <svg viewBox="-8 -8 16 16" stroke="#fbbf24" aria-hidden="true">
                  <circle r="6.8" strokeDasharray="1 2.2" />
                  <path d="M 0 -4.6 A 4.6 4.6 0 1 1 -4.6 0 A 2.6 2.6 0 1 0 0 -2.6 A 1.2 1.2 0 1 1 -1.2 0" />
                </svg>
              </>
            ) : null}
            <span>{legal}</span>
          </div>
        </div>
      </div>
      </motion.div>
    </footer>
  )
}
