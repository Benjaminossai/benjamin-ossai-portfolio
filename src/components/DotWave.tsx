import { useEffect, useRef } from 'react'
import { calm } from '../lib/motion'

const GAP = 26

/** A field of dots that rolls slowly and swells under the pointer. Decoration only. */
export default function DotWave({ className = '' }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = canvas.current!, ctx = el.getContext('2d')!, host = el.parentElement!, still = calm()
    let W = 0, H = 0, id = 0, visible = false, x0 = -999, y0 = -999, x = -999, y = -999, power = 0, want = 0
    const draw = (t: number) => {
      id = 0
      x += (x0 - x) * 0.14; y += (y0 - y) * 0.14; power += (want - power) * 0.07
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#fff'; ctx.beginPath()
      const s = t / 1500
      for (let gy = GAP / 2; gy < H; gy += GAP) for (let gx = GAP / 2; gx < W; gx += GAP) {
        const roll = Math.sin(gx * 0.011 + s) + Math.cos(gy * 0.014 - s * 0.8 + gx * 0.004)
        const dx = gx - x, dy = gy - y, near = power * Math.exp(-(dx * dx + dy * dy) / 21000)
        const px = gx + dx * near * 0.32, py = gy + dy * near * 0.32 + roll * 3, r = 1.9 + roll * 0.55 + near * 3.6
        ctx.moveTo(px + r, py); ctx.arc(px, py, r, 0, 6.2832)
      }
      ctx.fill()
      if (visible && !still) id = requestAnimationFrame(draw)
    }
    const size = new ResizeObserver(() => {
      const dpr = Math.min(2, devicePixelRatio || 1)
      W = el.clientWidth; H = el.clientHeight; el.width = W * dpr; el.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!id) draw(performance.now())
    })
    size.observe(el)
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !id && !still) id = requestAnimationFrame(draw) })
    seen.observe(el)
    const over = (e: PointerEvent) => { const b = el.getBoundingClientRect(); x0 = e.clientX - b.left; y0 = e.clientY - b.top; if (!want) { x = x0; y = y0 } want = 1 }
    const out = () => { want = 0 }
    host.addEventListener('pointermove', over); host.addEventListener('pointerleave', out)
    return () => { cancelAnimationFrame(id); size.disconnect(); seen.disconnect(); host.removeEventListener('pointermove', over); host.removeEventListener('pointerleave', out) }
  }, [])
  return <canvas ref={canvas} aria-hidden className={`absolute inset-0 size-full ${className}`} />
}
