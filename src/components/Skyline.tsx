import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { MONTHS, ZONES } from '../lib/deliveries'

interface Cell { size: number; text: string; name: string }

/** The heatmap as a city: every block is a zone in a month, and its height is the value. Drag to turn it. */
export default function Skyline({ grid, at, pick, tone }: { grid: Cell[][]; at: [number, number]; pick: (z: number, m: number) => void; tone: string }) {
  const [turn, setTurn] = useState(-34), held = useRef<{ x: number; from: number } | null>(null)
  const move = (e: PointerEvent) => { if (held.current) setTurn(Math.max(-80, Math.min(-10, held.current.from - (e.clientX - held.current.x) * 0.25))) }
  return (
    <div className="city touch-pan-y cursor-grab active:cursor-grabbing" onPointerDown={e => { held.current = { x: e.clientX, from: turn } }} onPointerMove={move} onPointerUp={() => { held.current = null }} onPointerLeave={() => { held.current = null }}>
      <div className="ground" style={{ '--turn': `${turn}deg` } as CSSProperties}>
        {ZONES.map((z, r) => <span key={z} aria-hidden className="zone" style={{ '--r': r } as CSSProperties}>{z}</span>)}
        {MONTHS.map((m, c) => <span key={m} aria-hidden className="month" style={{ '--c': c } as CSSProperties}>{m}</span>)}
        {grid.map((row, r) => row.map((cell, c) => (
          <div key={`${r}-${c}`} className="tower" data-on={at[0] === r && at[1] === c} style={{ '--r': r, '--c': c, '--h': cell.size, '--tone': `var(--${tone})`, '--wait': `${(r + c) * 35}ms` } as CSSProperties}>
            <i aria-hidden className="side south" /><i aria-hidden className="side west" />
            <button type="button" aria-label={cell.name} onPointerEnter={() => pick(r, c)} onFocus={() => pick(r, c)} onClick={() => pick(r, c)} className="roof">{cell.text}</button>
          </div>
        )))}
      </div>
    </div>
  )
}
