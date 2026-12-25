import { useEffect, useRef, useState } from 'react'
import { Braces, ChartColumn, Database, FileSpreadsheet, Table2, type LucideIcon } from 'lucide-react'
import { LEVELS, TRACKER, levelOf, type SkillIcon, type TrackedSkill } from '../data/site'
import { calm, useEased } from '../lib/motion'

const ICONS: Record<SkillIcon, LucideIcon> = { sheet: FileSpreadsheet, table: Table2, database: Database, chart: ChartColumn, code: Braces }

/** The levels as widths, so the axis and every bar share the same columns. */
const STAGES = LEVELS.map((l, i) => ({ ...l, size: (LEVELS[i + 1]?.from ?? 100) - l.from }))
const COLUMNS = { gridTemplateColumns: STAGES.map(s => `minmax(0,${s.size}fr)`).join(' ') }

function Row({ skill, order }: { skill: TrackedSkill; order: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const [target, setTarget] = useState(() => (calm() ? skill.percent : 0))
  useEffect(() => {
    if (calm()) return setTarget(skill.percent)
    let wait = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      wait = window.setTimeout(() => setTarget(skill.percent), 150 + order * 110)
    }, { rootMargin: '0px 0px -10%' })
    io.observe(ref.current!)
    return () => { io.disconnect(); clearTimeout(wait) }
  }, [skill.percent, order])
  // One eased number drives the bar and the figure, so they always agree.
  const now = useEased(target, 1300)
  const Icon = ICONS[skill.icon], level = levelOf(skill.percent)

  return (
    <li ref={ref} className="skill-row">
      <span aria-hidden className="[grid-area:icon] grid size-11 place-items-center rounded-[13px] bg-panel text-ink"><Icon size={20} strokeWidth={1.75} /></span>
      <span className="[grid-area:name] text-[1.1rem] font-semibold leading-tight tracking-tight">{skill.name}</span>
      <span className="[grid-area:level] text-[.95rem] leading-tight text-soft">{level}</span>
      <span aria-hidden className="[grid-area:value] text-right text-[1.3rem] font-semibold leading-none tracking-tight">{Math.round(now)}%</span>
      <span role="meter" aria-label={`${skill.name}, estimated progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={skill.percent} aria-valuetext={`${skill.percent}%, ${level}`} className="[grid-area:bar] grid gap-[3px]" style={COLUMNS}>
        {STAGES.map(s => (
          <span key={s.name} className="h-2 overflow-hidden rounded-[2px] bg-line first:rounded-l-full last:rounded-r-full">
            <span className="block h-full bg-data" style={{ width: `${Math.min(1, Math.max(0, (now - s.from) / s.size)) * 100}%` }} />
          </span>
        ))}
      </span>
    </li>
  )
}

/** Skills in progress, drawn as one chart. Edit the values in src/data/site.ts. */
export default function SkillTracker() {
  let order = 0
  return (
    <div className="card reveal mt-4 p-7 sm:p-9 lg:p-11">
      <div className="grid gap-x-14 gap-y-4 lg:grid-cols-[15rem_1fr]">
        <h3 className="text-[1.9rem] lg:text-[2.1rem]">{TRACKER.title}</h3>
        <p className="max-w-[60ch] text-[1.08rem] leading-relaxed text-soft">{TRACKER.intro}</p>
      </div>
      <div aria-hidden className="mt-10 hidden lg:grid lg:grid-cols-[15rem_1fr] lg:gap-x-14">
        <span />
        <div className="skill-row pb-3 text-[.92rem] text-soft"><span className="[grid-area:bar] grid gap-[3px]" style={COLUMNS}>{STAGES.map(s => <span key={s.name}>{s.name}</span>)}</span></div>
      </div>
      <div className="mt-8 lg:mt-0">
        {TRACKER.groups.map(g => (
          <section key={g.name} aria-label={g.name} className="grid gap-x-14 gap-y-5 border-t border-line py-6 last:pb-0 lg:grid-cols-[15rem_1fr] lg:py-7 lg:last:pb-0">
            <h4 className="text-[1.02rem] font-medium leading-snug text-soft lg:flex lg:min-h-11 lg:items-center lg:self-start">{g.name}</h4>
            <ul className="space-y-6">{g.skills.map(s => <Row key={s.name} skill={s} order={order++ % 5} />)}</ul>
          </section>
        ))}
      </div>
      <p className="mt-7 border-t border-line pt-5 text-[.95rem] text-soft">{TRACKER.note}</p>
    </div>
  )
}
