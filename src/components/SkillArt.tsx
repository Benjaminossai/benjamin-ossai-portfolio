import { useEffect, useRef, type CSSProperties } from 'react'
import { CITYMART, CITYMART_PROFIT } from '../data/projects'
import { food } from '../lib/foods'

const at = (i: number, x = 0, y = 0) => ({ '--i': i, '--x': `${x}px`, '--y': `${y}px` } as CSSProperties)
const tomatoes = food('Tomatoes, fresh').p, top = Math.max(...tomatoes)
const margin = (name: string) => CITYMART_PROFIT[name] / CITYMART.category.find(c => c[0] === name)![1]

/** Three tables slide together into one. */
const Join = () => <>{[0, 1, 2].map(c => <g key={c} className="move" style={at(c, (c - 1) * 34)}>{[0, 1, 2, 3].map(r => <rect key={r} x={28 + c * 62} y={4 + r * 19} width={58} height={15} rx={4} className={r ? 'a2' : 'a1'} />)}</g>)}</>
/** Six labels merge into three. */
const Merge = () => <>{[0, 1, 2, 3, 4, 5].map(i => { const to = Math.floor(i / 2); return <rect key={i} x={28 + to * 64} y={26} width={56} height={26} rx={13} className={`move ${i % 2 ? 'a2 gone' : 'a1'}`} style={at(i, i * 38 - 34 - to * 64 + 8, i % 2 ? 24 : -24)} /> })}</>
/** The real price of tomatoes, December to May. */
const Bars = () => <>{tomatoes.map((p, i) => <rect key={i} x={28 + i * 31} y={78 - (72 * p) / top} width={24} height={(72 * p) / top} rx={4} className={`grow ${i === 5 ? 'a1' : 'a2'}`} style={at(i)} />)}</>
/** Fresh Produce and Personal Care: the same sales, very different profit. */
const Margins = () => <>{['Fresh Produce', 'Personal Care'].map((n, i) => <g key={n}><rect x={28} y={10 + i * 36} width={182} height={26} rx={6} className="a2" /><rect x={28} y={10 + i * 36} width={182 * margin(n)} height={26} rx={6} className="a1 wide" style={at(i * 2)} /></g>)}</>
/** A dashboard puts itself together. */
const Board = () => <>{[[28, 4, 42, 22], [75, 4, 42, 22], [122, 4, 42, 22], [169, 4, 42, 22], [28, 32, 113, 46], [147, 32, 64, 46]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={5} className={`move ${i === 0 || i === 4 ? 'a1' : 'a2'}`} style={at(i, (i % 2 ? 1 : -1) * 16, 30)} />)}</>

/** A query filters rows down to the ones it asks for. */
const Query = () => <>{[0, 1, 2, 3].map(r => <rect key={r} x={28} y={4 + r * 20} width={r % 2 ? 184 : 132} height={14} rx={4} className={`wide ${r % 2 ? 'a1' : 'a2'}`} style={at(r)} />)}</>

const ART = [Join, Merge, Bars, Margins, Board, Query]

/** Small moving picture of what the skill does. Plays when it comes into view, and again on hover. */
export default function SkillArt({ kind }: { kind: number }) {
  const ref = useRef<SVGSVGElement>(null), Art = ART[kind]
  useEffect(() => {
    const el = ref.current!, card = el.closest('a')!
    const play = () => { el.classList.remove('play'); el.getBoundingClientRect(); el.classList.add('play') }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); play() } }, { rootMargin: '0px 0px -12%' })
    io.observe(el)
    const again = (e: PointerEvent) => { if (e.pointerType === 'mouse') play() }
    card.addEventListener('pointerenter', again)
    return () => { io.disconnect(); card.removeEventListener('pointerenter', again) }
  }, [])
  return <svg ref={ref} aria-hidden viewBox="28 0 184 82" className="art mb-7 h-[82px] w-[184px] overflow-visible"><Art /></svg>
}
