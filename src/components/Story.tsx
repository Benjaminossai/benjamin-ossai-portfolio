import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { SITE } from '../data/site'
import { Link } from '../lib/router'
import Rise from './Rise'
import OrderField, { type Stage } from './OrderField'
import { CvButton, btn } from './ui'

const Key = () => (
  <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[.95rem] text-white/85">
    {[['#ffffff', 'On time'], ['#8c9df2', 'Late'], ['#ff8159', 'Failed']].map(([c, t]) => <li key={t} className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: c }} />{t}</li>)}
  </ul>
)

function Step({ children }: { children: ReactNode }) {
  return (
    <div className="wrap pointer-events-none flex min-h-[100svh] flex-col justify-end pb-[7svh] pt-[50svh] lg:justify-center lg:py-28">
      <div className="pointer-events-auto max-w-[35rem] lg:w-[40%]">{children}</div>
    </div>
  )
}
const Big = ({ children }: { children: ReactNode }) => <h2 className="text-[clamp(2.1rem,4.6vw,4rem)]">{children}</h2>
const Say = ({ children }: { children: ReactNode }) => <p className="mt-5 max-w-[42ch] text-[1.08rem] leading-relaxed text-white/85 lg:text-[1.2rem]">{children}</p>

/** Opening of the home page: the same 508 dots rearrange as the visitor scrolls. */
export default function Story() {
  const steps = useRef<HTMLDivElement>(null)
  const [stage, setStage] = useState<Stage>(0)
  useEffect(() => {
    // On phones the text sits under the picture, so it dissolves line by line before it reaches the dots.
    const fade = () => {
      setStage(Math.max(0, [...steps.current!.children].filter(c => c.getBoundingClientRect().top <= innerHeight / 2).length - 1) as Stage)
      ;[...steps.current!.children].forEach(c => {
      const text = c.firstElementChild as HTMLElement, box = text.getBoundingClientRect(), edge = innerHeight * 0.47 - box.top
      const mask = innerWidth >= 1024 || edge < -innerHeight * 0.035 ? '' : `linear-gradient(transparent ${edge}px, #000 ${edge + innerHeight * 0.035}px)`
      text.style.maskImage = mask
      text.style.visibility = mask && edge > box.height ? 'hidden' : ''
      })
    }
    fade()
    addEventListener('scroll', fade, { passive: true }); addEventListener('resize', fade)
    return () => { removeEventListener('scroll', fade); removeEventListener('resize', fade) }
  }, [])

  return (
    <section id="top" aria-label="Introduction" className="relative touch-pan-y -mt-16 text-white">
      <div className="absolute inset-0">
        <div className={`story-bg sticky top-0 h-[100svh] overflow-hidden ${stage === 0 ? 'bg-brand' : 'bg-night'}`}><OrderField stage={stage} /></div>
      </div>
      <div ref={steps} className="relative">
        <Step>
          <h1 className="text-[clamp(3.5rem,8.4vw,7.6rem)] leading-[.88] tracking-[-.045em] rise-now"><Rise>Benjamin Ossai</Rise></h1>
          <p className="mt-5 text-[1.2rem] font-medium lg:text-[1.45rem]">{SITE.title}</p>
          <p className="mt-3 max-w-[36ch] text-[1.08rem] leading-relaxed text-white/85 lg:text-[1.2rem]">{SITE.tagline}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/#projects" className={`${btn.solid} !bg-white !text-night hover:!bg-white/85`}>Explore my projects</Link>
            <CvButton className="!border-white/50 hover:!border-white hover:!bg-white/10" />
          </div>
          <p className="mt-5 flex items-center gap-2 text-[.95rem] text-white/85 lg:mt-8 lg:text-base"><ArrowDown size={18} aria-hidden className="shrink-0" /><span className="lg:hidden">Drag the globe to spin it</span><span className="max-lg:hidden">Every dot is a delivery order. Spin the globe, tap a dot, or scroll to sort them.</span></p>
        </Step>
        <Step>
          <Big>Four in ten arrive late</Big>
          <Say>192 of 491 completed deliveries took longer than promised. Each order now sits where it landed against its own deadline.</Say>
          <div className="mt-6"><Key /></div>
        </Step>
        <Step>
          <Big>The zone decides</Big>
          <Say>Ikeja, Surulere and Yaba deliver about three in four orders on time. In Ikorodu it is fewer than one in four.</Say>
          <div className="mt-6"><Key /></div>
        </Step>
        <Step>
          <Big>And that is where orders disappear</Big>
          <Say>17 orders were never delivered. Ten of them were in Ikorodu, a zone with only 15% of the volume. That is where a manager should act first.</Say>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to="/projects/swift-dispatch" className={`${btn.solid} !bg-white !text-night hover:!bg-white/85`}>Read the case study <ArrowRight size={18} aria-hidden /></Link>
            <span className="text-[.95rem] text-white/75">Simulated data</span>
          </div>
        </Step>
      </div>
    </section>
  )
}
