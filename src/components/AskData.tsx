import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import { QUESTIONS } from '../lib/questions'
import { Link } from '../lib/router'

export const askEvent = (i: number) => dispatchEvent(new CustomEvent('app:ask', { detail: i }))

export default function AskData() {
  const [i, setI] = useState(0)
  const [grown, setGrown] = useState(false)
  useEffect(() => {
    const ask = (e: Event) => setI((e as CustomEvent<number>).detail)
    addEventListener('app:ask', ask)
    return () => removeEventListener('app:ask', ask)
  }, [])
  useEffect(() => { setGrown(false); const t = setTimeout(() => setGrown(true), 60); return () => clearTimeout(t) }, [i])
  const q = QUESTIONS[i], top = Math.max(...q.bars.map(b => b.value))

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
      <div role="group" aria-label="Questions" className="-mx-[18px] flex gap-2 overflow-x-auto px-[18px] pb-2 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0">
        {QUESTIONS.map((x, n) => (
          <button key={x.q} type="button" aria-pressed={n === i} onClick={() => setI(n)}
            className={`group flex shrink-0 items-center justify-between gap-4 rounded-full border px-5 py-3 text-left transition-colors lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:px-0 lg:py-[1.05rem] lg:text-[1.3rem] lg:font-medium lg:tracking-tight ${n === i ? 'border-ink bg-ink text-on-ink lg:bg-transparent lg:text-ink' : 'border-line text-soft hover:text-ink'}`}>
            <span className="whitespace-nowrap lg:whitespace-normal">{x.q}</span>
            <ArrowRight size={20} aria-hidden className={`hidden shrink-0 transition-[transform,opacity] lg:block ${n === i ? '' : '-translate-x-3 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'}`} />
          </button>
        ))}
      </div>
      <div aria-live="polite" className="card flex min-h-[33rem] flex-col p-6 sm:p-9">
        <div key={i} className="turn-in flex flex-1 flex-col">
          <p className="text-soft">{q.from}</p>
          <p className="mt-2 max-w-[34ch] text-[1.4rem] font-semibold leading-snug tracking-tight sm:text-[1.75rem]">{q.answer}</p>
          <div className="my-8 flex flex-1 flex-col justify-center gap-2.5">
            {q.bars.map((b, n) => (
              <div key={b.name} className="grid grid-cols-[6.6rem_1fr] items-center gap-3 sm:grid-cols-[8.4rem_1fr]">
                <span className={`text-[.96rem] leading-tight ${b.hot ? 'font-semibold' : 'text-soft'}`}>{b.name}</span>
                <span className="flex items-center gap-4">
                  <span className={"bar solid h-7 min-w-[3px]"} style={{ '--bar': `var(--${b.hot ? 'data' : 'data-mid'})`, width: grown ? `${(b.value / top) * 78}%` : '0%', transitionDelay: `${n * 45}ms` } as CSSProperties} />
                  <span className="text-[.95rem] font-semibold">{b.show}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-[.96rem]">
            <p className="text-soft">How it is calculated: {q.note.charAt(0).toLowerCase() + q.note.slice(1)}</p>
            <Link to={q.to} className="textlink font-semibold">Open the case study</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
