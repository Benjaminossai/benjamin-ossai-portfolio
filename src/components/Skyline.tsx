import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { MONTHS, ZONES } from '../lib/deliveries'
import { calm } from '../lib/motion'

interface Cell { size: number; text: string; name: string }

/** The heatmap as a city: every block is a zone in a month, and its height is the value. It turns as the page scrolls, until a visitor drags it. */
export default function Skyline({ show, grid, at, pick, tone }: { show: { turn: number; zone?: number; month?: number } | null; grid: Cell[][]; at: [number, number]; pick: (z: number, m: number) => void; tone: string }) {
  const [turn, setTurn] = useState(-34), held = useRef<{ x: number; from: number } | null>(null)
  const box = useRef<HTMLDivElement>(null), taken = useRef(false)
  useEffect(() => {
    if (calm()) return
    const go = () => { const b = box.current!.getBoundingClientRect(); if (!taken.current && b.top < innerHeight && b.bottom > 0) setTurn(Math.round((-72 + 58 * Math.min(1, Math.max(0, (innerHeight - b.top) / (innerHeight + b.height)))) * 2) / 2) }
    go(); addEventListener('scroll', go, { passive: true })
    return () => removeEventListener('scroll', go)
  }, [])
  useEffect(() => { if (show) { taken.current = true; setTurn(show.turn) } }, [show])
  const move = (e: PointerEvent) => { if (!held.current) return; if (Math.abs(e.clientX - held.current.x) > 5) taken.current = true; setTurn(Math.max(-80, Math.min(-10, held.current.from - (e.clientX - held.current.x) * 0.25))) }
  return (
    <div ref={box} className="city touch-pan-y cursor-grab active:cursor-grabbing" onPointerDown={e => { held.current = { x: e.clientX, from: turn } }} onPointerMove={move} onPointerUp={() => { held.current = null }} onPointerLeave={() => { held.current = null }}>
      <div className="ground" data-glide={!!show} style={{ '--turn': `${turn}deg` } as CSSProperties}>
        {ZONES.map((z, r) => <span key={z} aria-hidden className="zone" style={{ '--r': r } as CSSProperties}>{z}</span>)}
        {MONTHS.map((m, c) => <span key={m} aria-hidden className="month" style={{ '--c': c } as CSSProperties}>{m}</span>)}
        {grid.map((row, r) => row.map((cell, c) => (
          <div key={`${r}-${c}`} className="tower" data-dim={!!show && (show.zone !== undefined ? show.zone !== r : show.month !== c)} data-on={at[0] === r && at[1] === c} style={{ '--r': r, '--c': c, '--h': cell.size, '--tone': `var(--${tone})`, '--wait': `${(r + c) * 35}ms` } as CSSProperties}>
            <i aria-hidden className="side south" /><i aria-hidden className="side west" />
            <button type="button" aria-label={cell.name} onPointerEnter={() => pick(r, c)} onFocus={() => pick(r, c)} onClick={() => pick(r, c)} className="roof">{cell.text}</button>
          </div>
        )))}
      </div>
    </div>
  )
}
