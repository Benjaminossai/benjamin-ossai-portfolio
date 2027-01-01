import { ChevronDown } from 'lucide-react'
import projects from '../data/sql.json'
import { Code, Output } from './QueryLab'

/** Every question of one SQL practice set, each opening to its query and output. */
export default function SqlPractice({ set }: { set: 0 | 1 }) {
  const p = projects[set]
  return (
    <div>
      <p className="mb-4 text-soft">{p.note}</p>
      <div className="border-t border-line">
        {p.items.map(q => (
          <details key={q.question} className="group border-b border-line last:border-0">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold leading-snug [&::-webkit-details-marker]:hidden">
              {q.question}<ChevronDown size={20} aria-hidden className="shrink-0 text-data transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <div className="turn-in space-y-4 pb-6">
              <Code sql={q.sql} />
              <p className="leading-relaxed text-soft">{q.why}</p>
              <Output columns={q.columns} rows={q.rows as (string | number)[][]} />
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}
