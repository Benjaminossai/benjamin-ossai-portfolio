import { useEffect, useRef, useState } from 'react'
import { MONTHS, ORDERS, ZONES, summarise } from '../lib/deliveries'
import { naira } from '../lib/format'
import { calm } from '../lib/motion'

/** 0: globe in date order, from pole to pole. 1: time taken against the promise. 2: by zone. 3: failures only. */
export type Stage = 0 | 1 | 2 | 3
interface Spot { x: number; y: number; r: number; a: number }
interface Label { x: number; y: number; text: string; bold?: boolean; align?: CanvasTextAlign; size?: number }
interface Layout { spots: Spot[]; labels: Label[]; line?: { x: number; y1: number; y2: number } }
interface Box { x: number; y: number; w: number; h: number }

const N = ORDERS.length
const COLOR = ORDERS.map(o => (o.failed ? '#ff8159' : o.onTime ? '#ffffff' : '#8c9df2'))
const zones = ZONES.map(z => ({ name: z, ...summarise(ORDERS.filter(o => o.zone === z)) })).sort((a, b) => b.onTimeRate - a.onTimeRate)
/** Unit positions on the globe, evenly spread. */
const BALL = ORDERS.map((_, i) => { const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), t = i * 2.399963; return [r * Math.cos(t), y, r * Math.sin(t)] as const })
const DRIFT = 0.0042 // how far the globe turns by itself in one frame
const rank = (i: number) => (ORDERS[i].failed ? 2 : ORDERS[i].onTime ? 0 : 1)

/** Each dot sits at hours taken / hours promised, stacked so none overlap. */
function deadline(b: Box): Layout {
  const failedW = b.w * 0.13, w = b.w - failedW, max = 1.8, bins = 46
  const step = w / bins, spots: Spot[] = Array(N), pile = new Map<number, number>()
  const biggest = (() => { const c: Record<number, number> = {}; ORDERS.forEach(o => { if (o.actual) { const k = Math.floor((o.actual / o.promised / max) * bins); c[k] = (c[k] ?? 0) + 1 } }); return Math.max(...Object.values(c)) })()
  const base = b.y + b.h - 34, dy = Math.min(step, (b.h - 74) / biggest)
  let f = 0
  ORDERS.forEach((o, i) => {
    const r = Math.max(1.5, Math.min(step, dy) * 0.42)
    if (!o.actual) { spots[i] = { x: b.x + w + failedW * 0.35 + (f % 3) * step, y: base - Math.floor(f / 3) * Math.max(dy, r * 2.4), r, a: 1 }; f++; return }
    // Bin edges line up with the promise, so late dots never sit left of the line.
    const ratio = o.actual / o.promised
    const k = Math.min(bins - 1, ratio <= 1 ? Math.ceil(ratio * (bins / max) - 1e-9) - 1 : Math.floor(ratio * (bins / max) + 0.45))
    const n = pile.get(k) ?? 0
    pile.set(k, n + 1)
    spots[i] = { x: b.x + (k + 0.5) * step, y: base - n * dy, r, a: 1 }
  })
  const px = b.x + (Math.ceil(bins / max) + 0.0) * step
  return {
    spots, line: { x: px, y1: b.y + 22, y2: base + 10 },
    labels: [
      { x: px, y: b.y + 8, text: 'Promised time', align: 'center', bold: true },
      { x: b.x, y: base + 28, text: 'Early' }, { x: b.x + w * 0.93, y: base + 28, text: 'Late', align: 'right' },
      { x: b.x + b.w, y: base + 28, text: 'Failed', align: 'right' },
    ],
  }
}

function byZone(b: Box, onlyFailed: boolean): Layout {
  const wide = b.w > 430, left = wide ? 128 : 0, right = 84, rowH = b.h / zones.length
  const w = b.w - left - right, lift = wide ? 0 : 9
  const cell = Math.min((rowH - (wide ? 18 : 27)) / 3, w / 38), spots: Spot[] = Array(N), labels: Label[] = []
  zones.forEach((z, row) => {
    const mid = b.y + rowH * (row + 0.5) + lift
    ORDERS.map((_, i) => i).filter(i => ORDERS[i].zone === z.name).sort((p, q) => rank(p) - rank(q)).forEach((i, n) => {
      const hot = ORDERS[i].failed
      spots[i] = { x: b.x + left + (Math.floor(n / 3) + 0.5) * cell, y: mid + ((n % 3) - 1) * cell, r: cell * (onlyFailed ? (hot ? 0.49 : 0.3) : 0.39), a: onlyFailed && !hot ? 0.28 : 1 }
    })
    labels.push({ x: b.x, y: wide ? mid : mid - cell * 1.5 - 11, text: z.name, size: wide ? 16 : 13 })
    labels.push({ x: b.x + b.w, y: mid, text: onlyFailed ? String(z.failed) : `${z.onTimeRate.toFixed(1)}%`, bold: true, align: 'right', size: wide ? 21 : 17 })
  })
  return { spots, labels }
}

/** The full-screen picture behind the opening of the home page. One moving dot per order. */
export default function OrderField({ stage }: { stage: Stage }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const want = useRef(stage)
  const wake = useRef(() => {})
  const [tip, setTip] = useState<{ i: number; x: number; y: number; flip: boolean } | null>(null)
  useEffect(() => { want.current = stage; setTip(null); wake.current() }, [stage])

  useEffect(() => {
    const el = canvas.current!, ctx = el.getContext('2d')!, still = calm()
    let W = 0, H = 0, layouts: Layout[] = [], shown = -1, labelsIn = 0, id = 0, visible = true, last = 0, hover = -1
    let yaw = 0.4, pitch = -0.32, turn = DRIFT, lean = 0, lock = 0, wave = -1, from: readonly [number, number, number] = [0, 0, 1]
    let held: { x: number; y: number; moved: number } | null = null, globe = { x: 0, y: 0, R: 1 }
    const mouse = { x: -999, y: -999 }
    const p = ORDERS.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, r: 0, a: 0 }))

    function measure() {
      const box = el.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1)
      const first = !W
      W = box.width; H = box.height
      el.width = W * dpr; el.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const wide = W >= 1024, pad = Math.max(18, (W - 1280) / 2 + 44)
      const area: Box = wide ? { x: W * 0.47, y: 116, w: W - pad - W * 0.47, h: H - 190 } : { x: 20, y: 78, w: W - 40, h: H * 0.47 - 40 }
      const hero: Box = wide ? { x: W * 0.46, y: 78, w: W * 0.54 - 24, h: H - 112 } : { x: 16, y: 74, w: W - 32, h: H * 0.45 - 36 }
      globe = { x: hero.x + hero.w / 2, y: hero.y + hero.h / 2, R: Math.min(hero.w, hero.h) * 0.46 }
      layouts = [{ spots: [], labels: [] }, deadline(area), byZone(area, false), byZone(area, true)]
      // The orders fly in from all over the screen and settle on the globe.
      if (first) p.forEach((d, i) => { d.x = (((i * 73) % 101) / 101) * W; d.y = (((i * 37) % 97) / 97) * H })
      wake.current()
    }

    function frame(t: number) {
      id = 0
      const dt = Math.min(2.2, (t - last) / 16.7 || 1); last = t
      const s = want.current, L = layouts[s]
      if (s !== shown) { shown = s; labelsIn = 0; lock = 0 }
      labelsIn = still ? 1 : Math.min(1, labelsIn + 0.022 * dt)
      if (!still && s === 0) {
        if (!held) { turn += ((turn < 0 ? -DRIFT : DRIFT) - turn) * 0.022 * dt; yaw += turn * dt; pitch += (-0.32 + lean - pitch) * 0.03 * dt }
        lock = Math.min(1, lock + 0.0075 * dt)
        if (wave >= 0 && (wave += 0.045 * dt) > 3.6) wave = -1
      }
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch)
      ctx.clearRect(0, 0, W, H)
      let moving = s === 0
      for (let i = 0; i < N; i++) {
        const d = p[i]
        let gx: number, gy: number, gr: number, ga: number
        if (s) ({ x: gx, y: gy, r: gr, a: ga } = L.spots[i])
        else {
          // Turn the globe, then draw it in perspective: near dots are large and bright, far dots small and faint.
          const [bx, by, bz] = BALL[i], x = bx * cy + bz * sy, z0 = bz * cy - bx * sy, y = by * cp - z0 * sp, z = by * sp + z0 * cp
          let out = 1
          if (wave >= 0) { const away = Math.acos(Math.max(-1, Math.min(1, bx * from[0] + by * from[1] + bz * from[2]))); out += 0.2 * Math.exp(-(((away - wave) / 0.3) ** 2)) * (1 - wave / 3.6) }
          const k = 3.2 / (3.2 - z * out)
          gx = globe.x + x * out * k * globe.R; gy = globe.y + y * out * k * globe.R
          gr = globe.R * 0.0175 * k * k * out; ga = 0.2 + 0.8 * Math.max(0, Math.min(1, (z + 0.75) / 1.35))
          if (z > 0 && !held && !still) { const mx = gx - mouse.x, my = gy - mouse.y, m = Math.hypot(mx, my); if (m < 70 && m > 0.1) { const push = (1 - m / 70) * 20; gx += (mx / m) * push; gy += (my / m) * push; gr *= 1 + (1 - m / 70) * 0.55 } }
        }
        if (still) { d.x = gx; d.y = gy; d.r = gr; d.a = ga } else {
          const lag = 0.03 + (i % 17) * 0.0022
          d.vx = (d.vx + (gx - d.x) * lag * dt) * Math.pow(0.76, dt); d.vy = (d.vy + (gy - d.y) * lag * dt) * Math.pow(0.76, dt)
          d.x += d.vx * dt; d.y += d.vy * dt; d.r += (gr - d.r) * 0.09 * dt; d.a += (ga - d.a) * 0.08 * dt
          if (lock) { const grip = Math.min(1, lock ** 3 * dt); d.x += (gx - d.x) * grip; d.y += (gy - d.y) * grip; d.r += (gr - d.r) * grip; d.a += (ga - d.a) * grip }
          if (Math.abs(d.vx) + Math.abs(d.vy) > 0.02 || Math.abs(ga - d.a) > 0.01) moving = true
        }
        ctx.globalAlpha = Math.min(1, Math.max(0, d.a)); ctx.fillStyle = COLOR[i]
        ctx.beginPath(); ctx.arc(d.x, d.y, Math.max(0, d.r) * (i === hover ? 1.7 : 1), 0, 6.2832); ctx.fill()
      }
      const show = Math.max(0, labelsIn * 1.8 - 0.8)
      if (show && s) {
        ctx.globalAlpha = show; ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'
        if (L.line) { ctx.fillRect(L.line.x - 1, L.line.y1, 2, L.line.y2 - L.line.y1) }
        for (const l of L.labels) { ctx.font = `${l.bold ? 650 : 450} ${l.size ?? (W < 1024 ? 13 : 15)}px "Schibsted Grotesk Variable", sans-serif`; ctx.textAlign = l.align ?? 'left'; ctx.fillText(l.text, l.x, l.y) }
      }
      ctx.globalAlpha = 1
      if (visible && !still && (moving || labelsIn < 1)) id = requestAnimationFrame(frame)
    }
    wake.current = () => { if (!id && visible && W) { last = performance.now(); id = requestAnimationFrame(frame) } }

    const over = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top
      const inside = want.current === 0 && Math.hypot(mouse.x - globe.x, mouse.y - globe.y) < globe.R * 1.2
      host.style.cursor = held ? 'grabbing' : inside && !(e.target as Element).closest('a, button') ? 'grab' : ''
      lean = inside ? ((mouse.y - globe.y) / globe.R) * -0.22 : 0
      if (held) {
        const dx = e.clientX - held.x, dy = e.pointerType === 'touch' ? 0 : e.clientY - held.y
        turn = dx / globe.R; yaw += turn; pitch = Math.max(-1.2, Math.min(1.2, pitch - dy / globe.R))
        held = { x: e.clientX, y: e.clientY, moved: held.moved + Math.abs(dx) + Math.abs(dy) }
        if (held.moved > 6) { if (hover >= 0) { hover = -1; setTip(null) } return wake.current() }
      }
      let best = -1, dist = e.pointerType === 'touch' ? 24 : 15
      if (mouse.y >= 0 && mouse.y <= H) p.forEach((d, i) => { if (d.a < 0.6 && !want.current) return; const m = Math.hypot(d.x - mouse.x, d.y - mouse.y); if (m < dist) { dist = m; best = i } })
      if (best !== hover || best >= 0) { hover = best; setTip(best < 0 ? null : { i: best, x: p[best].x, y: p[best].y, flip: p[best].x > W - 250 }) }
      wake.current()
    }
    /** Hold to spin the globe. A tap sends a ripple across it. */
    const press = (e: PointerEvent) => {
      if (still || want.current || e.button || (e.target as Element).closest('a, button')) return
      const b = el.getBoundingClientRect(), x = (e.clientX - b.left - globe.x) / globe.R, y = (e.clientY - b.top - globe.y) / globe.R
      if (Math.hypot(x, y) > 1.2) return
      if (e.pointerType === 'mouse') e.preventDefault()
      held = { x: e.clientX, y: e.clientY, moved: 0 }
      over(e)
    }
    const release = (e: PointerEvent) => {
      if (!held) return
      if (held.moved < 6 && e.type === 'pointerup') {
        const b = el.getBoundingClientRect(), q = 1.12
        let x = (e.clientX - b.left - globe.x) / globe.R / q, y = (e.clientY - b.top - globe.y) / globe.R / q
        const m = Math.max(1, Math.hypot(x, y)); x /= m; y /= m
        const z = Math.sqrt(Math.max(0, 1 - x * x - y * y))
        const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), by = y * cp + z * sp, z0 = z * cp - y * sp
        from = [x * cy - z0 * sy, by, x * sy + z0 * cy]; wave = 0
      }
      held = null; host.style.cursor = ''; wake.current()
    }
    const out = () => { mouse.x = -999; lean = 0; if (hover >= 0) { hover = -1; setTip(null) } wake.current() }
    const host = el.closest('section')!
    host.addEventListener('pointermove', over); host.addEventListener('pointerleave', out)
    host.addEventListener('pointerdown', press); addEventListener('pointerup', release); addEventListener('pointercancel', release)
    const size = new ResizeObserver(measure); size.observe(el)
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake.current() }); seen.observe(el)
    document.fonts?.ready.then(() => wake.current())
    return () => { cancelAnimationFrame(id); size.disconnect(); seen.disconnect(); host.removeEventListener('pointermove', over); host.removeEventListener('pointerleave', out); host.removeEventListener('pointerdown', press); removeEventListener('pointerup', release); removeEventListener('pointercancel', release) }
  }, [])

  const o = tip && ORDERS[tip.i]
  return (
    <>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full" />
      {tip && o && (
        <div className="pointer-events-none absolute z-20 w-56 rounded-2xl bg-white p-4 text-[.93rem] leading-snug text-night shadow-2xl" style={{ left: tip.x, top: tip.y, transform: `translate(${tip.flip ? 'calc(-100% - 14px)' : '14px'}, -50%)` }}>
          <p className="font-semibold">{o.zone}, {MONTHS[o.month - 1]} 2026</p>
          <p className="text-[#555a69]">{o.service} delivery, {o.failed ? 'no fee' : naira(o.revenue)}</p>
          <p className="mt-2 font-medium">{o.failed ? 'Failed, never delivered' : `${o.actual} h taken, ${o.promised} h promised`}</p>
        </div>
      )}
    </>
  )
}
